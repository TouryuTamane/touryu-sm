const MODEL_CANDIDATES = [
  {
    id: '@cf/google/gemma-4-26b-a4b-it',
    extraOptions: {
      chat_template_kwargs: { enable_thinking: false }
    }
  },
  {
    id: '@cf/meta/llama-3.3-70b-instruct-fp8-fast',
    extraOptions: {}
  }
];

const SYSTEM_PROMPT = `あなたは隠れ家バーのマスター。ユーザーの日常シチュエーション5問の回答からS/M・Dom/Sub特性を分析し、必ず以下のJSONのみを出力してください（マークダウンのコードブロック、前置き、解説は一切不要）。
{
  "title": "ユニークな総合タイプ名",
  "dominance": 0-100の整数,
  "submission": 0-100の整数,
  "proactivity": 0-100の整数,
  "reactivity": 0-100の整数,
  "analysis": "150文字前後の精密分析（大人のユーモアを持つバーのマスター口調）",
  "compatibility": "80文字前後の相性が良いタイプの解説"
}`;

const CAPACITY_FALLBACK = {
  error: 'CAPACITY_REACHED',
  status: 429,
  title: '本日のカウンセリングは満員です',
  message:
    '本日のカウンセリングは満員です（翌朝9時にリセットされます）。\nすまないね、また明日の夜、静かなカウンターで待っているよ。'
};

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store'
    }
  });
}

function clampScore(value) {
  const num = Number(value);
  if (!Number.isFinite(num)) return 50;
  return Math.max(0, Math.min(100, Math.round(num)));
}

function sanitizeText(value, maxLen = 160) {
  return String(value ?? '')
    .replace(/[\r\n\t]+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

function safePreview(obj, maxLen = 600) {
  try {
    const str = typeof obj === 'string' ? obj : JSON.stringify(obj);
    return String(str ?? '').slice(0, maxLen);
  } catch {
    return '[unserializable response]';
  }
}

function extractMessageContent(content) {
  if (typeof content === 'string') return content;
  if (Array.isArray(content)) {
    return content
      .map((part) => {
        if (typeof part === 'string') return part;
        if (part && typeof part.text === 'string') return part.text;
        return '';
      })
      .join('\n');
  }
  return '';
}

function extractAiText(aiResult) {
  if (!aiResult) return '';
  if (typeof aiResult === 'string') return aiResult;

  // Workers AI 標準形式 ({ response: "..." | {...} } または { result: { response } })
  const directResponse = aiResult.response ?? aiResult.result?.response;
  if (typeof directResponse === 'string' && directResponse.trim()) {
    return directResponse;
  }
  if (directResponse && typeof directResponse === 'object') {
    return JSON.stringify(directResponse);
  }

  // OpenAI 互換形式 ({ choices: [{ message: { content } }] } または { result: { choices: ... } })
  const choices = aiResult.choices || aiResult.result?.choices;
  if (Array.isArray(choices) && choices.length > 0) {
    const msg = choices[0]?.message || choices[0];
    const primary = extractMessageContent(msg?.content);
    if (primary.trim()) return primary;
    if (typeof msg?.text === 'string' && msg.text.trim()) return msg.text;
    if (typeof msg?.reasoning_content === 'string' && msg.reasoning_content.trim()) {
      return msg.reasoning_content;
    }
    if (typeof msg?.reasoning === 'string' && msg.reasoning.trim()) {
      return msg.reasoning;
    }
  }

  if (typeof aiResult.output_text === 'string' && aiResult.output_text.trim()) {
    return aiResult.output_text;
  }

  return '';
}

function parseDiagnosisJson(rawText) {
  const cleaned = String(rawText || '')
    .replace(/```json\s*/gi, '')
    .replace(/```/g, '')
    .trim();

  if (!cleaned) {
    throw new Error('AI response text was empty');
  }

  let parsed = null;
  try {
    parsed = JSON.parse(cleaned);
  } catch {
    const start = cleaned.indexOf('{');
    const end = cleaned.lastIndexOf('}');
    if (start === -1 || end === -1 || end <= start) {
      throw new Error(`JSON object not found in AI response: ${cleaned.slice(0, 120)}`);
    }
    parsed = JSON.parse(cleaned.slice(start, end + 1));
  }

  if (!parsed || typeof parsed !== 'object') {
    throw new Error('Parsed AI response is not a JSON object');
  }

  const title = sanitizeText(parsed.title, 40) || '静謐な夜の観測者';
  const analysis =
    sanitizeText(parsed.analysis, 320) ||
    'ふむ、グラスの氷のように静かだが、心の奥には確かな温度を秘めているね。相手との距離を測りながら、心地よい均衡点を探すのが上手なタイプだよ。';
  const compatibility =
    sanitizeText(parsed.compatibility, 200) ||
    'あなたの繊細なペースを面白がり、時には背中を押し、時には身を委ねてくれる柔軟な相手と相性が良いだろう。';

  return {
    title,
    dominance: clampScore(parsed.dominance),
    submission: clampScore(parsed.submission),
    proactivity: clampScore(parsed.proactivity),
    reactivity: clampScore(parsed.reactivity),
    analysis,
    compatibility
  };
}

function isQuotaOrCapacityError(err) {
  const msg = String(err?.message || err || '');
  const lower = msg.toLowerCase();
  return (
    msg.includes('1027') ||
    lower.includes('neuron') ||
    lower.includes('daily free allocation') ||
    lower.includes('quota exceeded') ||
    lower.includes('rate limit')
  );
}

export async function onRequestPost(context) {
  const { request, env } = context;

  if (!env || !env.AI) {
    return jsonResponse(
      {
        error: 'AI_BINDING_MISSING',
        status: 503,
        title: '本日のカウンセリングは準備中です',
        message:
          'すまないね、まだバーのカウンターが開店準備中のようだ。\nCloudflare Pages の Workers AI バインディング（AI）を確認しておくれ。',
        detail: 'env.AI binding is not configured'
      },
      503
    );
  }

  let body;
  try {
    body = await request.json();
  } catch (err) {
    return jsonResponse(
      {
        error: 'INVALID_JSON',
        status: 400,
        title: '注文がうまく聞き取れなかったよ',
        message: 'もう一度最初から回答を送り直してみておくれ。',
        detail: String(err?.message || 'Invalid JSON body')
      },
      400
    );
  }

  const answers = Array.isArray(body?.answers) ? body.answers : [];
  if (answers.length !== 5) {
    return jsonResponse(
      {
        error: 'INVALID_ANSWERS',
        status: 400,
        title: '5つの答えが揃っていないようだ',
        message: 'すべての質問に答えてから、もう一度グラスを傾けておくれ。',
        detail: `Expected 5 answers, got ${answers.length}`
      },
      400
    );
  }

  const formattedAnswers = answers
    .map((item, idx) => {
      const q = sanitizeText(item?.question, 80);
      const selected = sanitizeText(item?.selected, 100);
      const freeText = sanitizeText(item?.freeText, 120);
      const parts = [`Q${idx + 1}: ${q}`];
      if (selected) parts.push(`選択: ${selected}`);
      if (freeText) parts.push(`自由記述: ${freeText}`);
      return parts.join(' / ');
    })
    .join('\n');

  let lastFailure = null;

  for (const candidate of MODEL_CANDIDATES) {
    let aiResponse;
    try {
      aiResponse = await env.AI.run(candidate.id, {
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: formattedAnswers }
        ],
        max_tokens: 1024,
        temperature: 0.7,
        ...candidate.extraOptions
      });
    } catch (err) {
      if (isQuotaOrCapacityError(err)) {
        return jsonResponse(CAPACITY_FALLBACK, 429);
      }

      lastFailure = {
        error: 'AI_MODEL_ERROR',
        status: 502,
        title: '診断の調合に失敗してしまったよ',
        message:
          'すまないね、奥の棚からグラスを取り出す途中で手が滑ってしまったようだ。\n少し間を置いて、もう一度試してみておくれ。',
        detail: sanitizeText(err?.message || err, 260),
        model: candidate.id
      };
      continue;
    }

    try {
      const rawText = extractAiText(aiResponse);
      const result = parseDiagnosisJson(rawText);
      return jsonResponse(result, 200);
    } catch (err) {
      const errMsg = sanitizeText(err?.message || err, 200);
      const rawPreview = safePreview(aiResponse, 600);
      lastFailure = {
        error: 'PARSE_ERROR',
        status: 502,
        title: '診断書の文字がかすれてしまったよ',
        message:
          'マスターのメモが少し読みにくくなってしまったようだ。\nもう一度試せば、今度は綺麗に書き出せるはずだよ。',
        detail: `${errMsg} | raw: ${rawPreview}`,
        model: candidate.id
      };
    }
  }

  return jsonResponse(
    lastFailure || {
      error: 'AI_MODEL_ERROR',
      status: 502,
      title: '診断の調合に失敗してしまったよ',
      message: 'もう一度試してみておくれ。',
      detail: 'Unknown failure'
    },
    502
  );
}

export async function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: {
      Allow: 'POST, OPTIONS'
    }
  });
}
