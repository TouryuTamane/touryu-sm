const MODEL_ID = '@cf/google/gemma-3-12b-it';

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

function extractAiText(aiResult) {
  if (!aiResult) return '';
  if (typeof aiResult === 'string') return aiResult;
  if (typeof aiResult.response === 'string') return aiResult.response;
  if (aiResult.response && typeof aiResult.response === 'object') {
    return JSON.stringify(aiResult.response);
  }
  const choiceContent = aiResult.choices?.[0]?.message?.content;
  if (typeof choiceContent === 'string') return choiceContent;
  return '';
}

function parseDiagnosisJson(rawText) {
  const cleaned = String(rawText || '')
    .replace(/```json\s*/gi, '')
    .replace(/```/g, '')
    .trim();

  const start = cleaned.indexOf('{');
  const end = cleaned.lastIndexOf('}');
  if (start === -1 || end === -1 || end <= start) {
    throw new Error('JSON object not found in AI response');
  }

  const parsed = JSON.parse(cleaned.slice(start, end + 1));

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
  return (
    msg.includes('1027') ||
    msg.includes('429') ||
    msg.toLowerCase().includes('neuron') ||
    msg.toLowerCase().includes('quota') ||
    msg.toLowerCase().includes('rate limit') ||
    msg.toLowerCase().includes('capacity')
  );
}

export async function onRequestPost(context) {
  const { request, env } = context;

  if (!env || !env.AI) {
    return jsonResponse(
      {
        error: 'AI_BINDING_MISSING',
        title: '本日のカウンセリングは準備中です',
        message:
          'すまないね、まだバーのカウンターが開店準備中のようだ。\nCloudflare Pages の Workers AI バインディング（AI）を確認しておくれ。'
      },
      503
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse(
      {
        error: 'INVALID_JSON',
        title: '注文がうまく聞き取れなかったよ',
        message: 'もう一度最初から回答を送り直してみておくれ。'
      },
      400
    );
  }

  const answers = Array.isArray(body?.answers) ? body.answers : [];
  if (answers.length !== 5) {
    return jsonResponse(
      {
        error: 'INVALID_ANSWERS',
        title: '5つの答えが揃っていないようだ',
        message: 'すべての質問に答えてから、もう一度グラスを傾けておくれ。'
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

  try {
    const aiResponse = await env.AI.run(MODEL_ID, {
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: formattedAnswers }
      ],
      max_tokens: 450,
      temperature: 0.7
    });

    const rawText = extractAiText(aiResponse);
    const result = parseDiagnosisJson(rawText);
    return jsonResponse(result, 200);
  } catch (err) {
    if (isQuotaOrCapacityError(err)) {
      return jsonResponse(CAPACITY_FALLBACK, 503);
    }

    return jsonResponse(CAPACITY_FALLBACK, 503);
  }
}

export async function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: {
      Allow: 'POST, OPTIONS'
    }
  });
}
