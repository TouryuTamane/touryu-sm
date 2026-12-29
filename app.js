(() => {
  'use strict';

  /**
   * 日常シチュエーションの質問プール（15問から毎回ランダムに5問を重複なく抽出）
   */
  const QUESTION_POOL = [
    {
      id: 1,
      theme: 'DINNER PLAN',
      title: '親しい相手と急遽ディナーへ。店選びから注文までどう進める？',
      desc: '夜の街、ふたりで歩く時間。一番しっくりくる立ち位置を選んでください。',
      choices: [
        '相手の好みを把握したうえで、自分が店もメニューもスマートに決めてリードしたい',
        '相手の行きたい場所や食べたいものを最優先して、隣で喜んで従いたい',
        '「どっちがいいと思う？」と少し試すような駆け引きを楽しみながら決めたい',
        '相手が迷っていたら背中を押しつつ、最終的な決定権は相手に委ねたい'
      ]
    },
    {
      id: 2,
      theme: 'UNEXPECTED RAIN',
      title: '旅行中、突然の土砂降りで予定が白紙に。相手が少し焦っているとき、あなたは？',
      desc: '思い通りにいかない場面ほど、人の隠れた本音は顔を出します。',
      choices: [
        '「任せて」と即座に代替案を出し、相手を自分のペースで落ち着かせる',
        '焦る相手の表情を少し愛おしく感じつつ、あえて少しだけからかって和ませる',
        '「どうしようか」と相手に寄り添い、相手の判断に身を任せてついていく',
        '濡れた状況すら受け入れて、相手が立て直してくれるのを静かに待つ'
      ]
    },
    {
      id: 3,
      theme: 'MIDNIGHT GAME',
      title: '気心知れた相手と夜更けに駆け引きのあるゲーム。一番心が躍る瞬間は？',
      desc: '勝ち負けそのものよりも、心の距離が揺れる瞬間に注目してみてください。',
      choices: [
        '相手をじわじわと追い詰め、困った顔や降参する瞬間を引き出したとき',
        '自分のシナリオ通りに盤面を完全にコントロールできたとき',
        '相手に手玉に取られ、「敵わないな」と降参して委ねたとき',
        '予想外の強い一手を打たれ、翻弄されてドキッとしたとき'
      ]
    },
    {
      id: 4,
      theme: 'LATE NIGHT',
      title: 'ひどく疲れた夜、信頼できる相手とふたりきり。どんな過ごし方を望む？',
      desc: '理性の鎧を少しだけ緩めたとき、あなたが求める温度感はどれですか。',
      choices: [
        '相手を自分の腕の中に収めて、自分が守ってあげる側でいたい',
        '思考を全部手放して、相手の言う通りに甘やかされたい・導かれたい',
        '相手の弱い部分や本音を引き出して、少し意地悪に可愛がりたい',
        '少し強引なくらいに引っ張ってもらって、日常を忘れさせてほしい'
      ]
    },
    {
      id: 5,
      theme: 'SECRET RULE',
      title: 'ふたりだけの「小さな約束やルール」を作るとしたら、どれに一番惹かれる？',
      desc: 'ルールという枠組みの中に、心地よさかスリルか、どちらを求めますか。',
      choices: [
        '自分がルールを決め、相手がそれを律儀に守ってくれる関係',
        '相手が決めたルールを、自分が忠実に守り抜くことで満たされる関係',
        '破ったらちょっとした「罰ゲーム」がある、スリルと遊び心のある関係',
        '相手の気まぐれや要求に、自分がどこまで応えられるか試される関係'
      ]
    },
    {
      id: 6,
      theme: 'TEAM PROJECT',
      title: '仕事や共同作業でプロジェクトを任されたとき、最も力を発揮できる役割は？',
      desc: '日常のチームワークにも、無意識のポジション取りが表れます。',
      choices: [
        '全体の指揮を執り、メンバーの配置や進行を自分の手で采配するリーダー役',
        '信頼できるリーダーの意図を完璧に汲み取り、期待以上に仕上げる右腕役',
        'あえて難題やプレッシャーを投げかけて、周囲の限界を引き出す仕掛け人役',
        '細かい指示や高いハードルを課されるほど燃えて、応えたくなる実務家役'
      ]
    },
    {
      id: 7,
      theme: 'HOLIDAY DRIVE',
      title: '休日のロングドライブ。車内での理想のポジションはどれに近い？',
      desc: 'ハンドルを握るか、隣で委ねるか。移動時間の空気感を想像してください。',
      choices: [
        '自分がハンドルを握り、ルートも音楽もすべてエスコートしたい',
        '助手席で相手の運転に身を任せ、飲み物を渡したりナビをして尽くしたい',
        '助手席から「そっちの道で本当に合ってる？」と少し揺さぶって反応を楽しみたい',
        '目的地すら聞かされず、相手の好きな場所へ連れ去られるようなドライブに憧れる'
      ]
    },
    {
      id: 8,
      theme: 'GIFT CHOICE',
      title: '大切な相手の誕生日プレゼント。選ぶときに一番ワクワクする瞬間は？',
      desc: '贈り物には、相手をどう見ているかという密かな願望が宿ります。',
      choices: [
        '「これを身につけてほしい」と自分のセンスで相手を彩るイメージをしたとき',
        '相手が欲しがっていたものをリサーチし、喜ぶ顔だけを考えて選んだとき',
        '少し意外性のあるものを選んで、開けた瞬間の戸惑いと照れ顔を狙うとき',
        '自分が贈るよりも、相手から「これが似合うから」と選ばれて贈られるとき'
      ]
    },
    {
      id: 9,
      theme: 'SMALL MISTAKE',
      title: '親しい相手がちょっとしたドジをして落ち込んでいる。あなたの最初の反応は？',
      desc: '優しさの中にも、人それぞれの温度と距離感があります。',
      choices: [
        '「ほら、次からはこうしなよ」と手際よくフォローして頼もしさを見せる',
        '「まったく、可愛いミスするね」と少しニヤリとからかってから慰める',
        '「自分もよくやるから大丈夫」と隣に座って同じ目線で寄り添う',
        '逆に自分がドジをして、相手から優しく窘められたり世話を焼かれたりする方が落ち着く'
      ]
    },
    {
      id: 10,
      theme: 'MY OBSESSION',
      title: '自分の「こだわり」やマイルールを、親しい相手と共有するとしたら？',
      desc: '譲れない美学や生活リズムを、相手とどうすり合わせますか。',
      choices: [
        '自分のこだわりを丁寧に伝え、相手にもそのスタイルに染まってほしい',
        '相手のこだわりを優先し、自分が相手の好みに合わせて変化する方が楽しい',
        '相手のこだわりをあえて少し崩してみて、どんな反応をするか見たくなる',
        '相手から「こうしてほしい」と細かく注文をつけられることに密かな喜びを感じる'
      ]
    },
    {
      id: 11,
      theme: 'CAFE WAITING',
      title: '待ち合わせに相手が15分遅れて駆けつけてきた。息を切らす相手にどう接する？',
      desc: 'ちょっとしたハプニングへの返し方に、関係性の力学が滲み出ます。',
      choices: [
        '「焦らなくていいよ、席は取ってある」と余裕を見せて主導権を握る',
        '「お仕置きにコーヒー一杯奢ってもらおうかな」と冗談めかして少し困らせる',
        '「無事でよかった、ゆっくり休んで」と気遣い、相手のペースに合わせる',
        '自分が遅れる側になって「ごめんなさい！」と頭を下げる場面の方が想像しやすい'
      ]
    },
    {
      id: 12,
      theme: 'MOVIE NIGHT',
      title: '週末の夜、部屋で映画を観ることに。作品選びと鑑賞中の雰囲気は？',
      desc: 'リラックスした空間ほど、素の立ち位置が自然に現れます。',
      choices: [
        '自分のとっておきの一本を選び、相手の隣で反応をじっくり観察したい',
        '相手が選んだ作品を素直に楽しみ、感想を聞きながら寄り添っていたい',
        'あえて少し刺激の強い作品を選び、相手が動揺する横顔を見るのが好き',
        '照明や飲み物まで相手にセッティングしてもらい、完全に委ねて観たい'
      ]
    },
    {
      id: 13,
      theme: 'DEEP TALK',
      title: 'バーのカウンターで相手と深い話になったとき、心地よい会話のバランスは？',
      desc: '言葉のやり取りにも、導く側と委ねる側のリズムがあります。',
      choices: [
        '質問を重ねて相手の本音や秘密を少しずつ引き出していく側',
        '相手の聞き上手な空気にほだされて、自分の弱音や本音をさらけ出す側',
        'あえて核心を突く一言を投げて、相手の心が揺れる瞬間を楽しむ側',
        '相手の言葉に深く頷き、価値観や考え方を素直に吸収したくなる側'
      ]
    },
    {
      id: 14,
      theme: 'SCHEDULE TROUBLE',
      title: '大事なイベント直前にトラブル発生！緊迫した空気の中で、あなたの心境は？',
      desc: 'ピンチのとき、あなたのスイッチはどの方向に入りますか。',
      choices: [
        'むしろ冷静になり、周囲にテキパキ指示を出して状況を掌握したくなる',
        '誰か信頼できる指揮官のもとで、言われた任務を完璧にこなすことに集中する',
        '慌てる周囲を横目に、スリルを楽しみながら大胆な打開策を仕掛けたくなる',
        '強いリーダーシップで「大丈夫、ついてこい」と引っ張ってくれる人に心底惚れる'
      ]
    },
    {
      id: 15,
      theme: 'MORNING ROUTINE',
      title: '休日の朝、相手と過ごす理想の目覚めはどれに近い？',
      desc: '一日の始まりの空気感から、あなたの深層の距離感を映し出します。',
      choices: [
        '先に起きてコーヒーを淹れ、まだ眠そうな相手を自分のペースで起こす',
        '相手より少し早く起きて朝食を用意し、「おはよう」と笑顔で迎えたい',
        'なかなか起きない相手を少し意地悪にくすぐったり、ちょっかいを出して起こす',
        '相手の声や気配で起こされ、「もう少し寝ていていいよ」と甘やかされたい'
      ]
    }
  ];

  const QUIZ_COUNT = 5;

  function pickRandomQuestions(pool, count) {
    const copy = pool.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy.slice(0, count);
  }

  const LOADING_MESSAGES = [
    'あなたの5つの答えから、心の重心を測っています。',
    '支配と従属の境界線を、静かに照らし出しています。',
    'グラスの氷が溶ける前に、診断書を仕上げよう。'
  ];

  // 状態管理
  const state = {
    currentIndex: 0,
    activeQuestions: [],
    answers: [],
    result: null,
    shareFullText: '',
    cardBlob: null,
    cardFile: null,
    loadingTimer: null,
    toastTimer: null
  };

  function initQuizSession() {
    state.currentIndex = 0;
    state.activeQuestions = pickRandomQuestions(QUESTION_POOL, QUIZ_COUNT);
    state.answers = state.activeQuestions.map(() => ({ choiceIndex: null, freeText: '' }));
    state.result = null;
    state.cardBlob = null;
    state.cardFile = null;
  }

  // DOM要素
  const screens = {
    intro: document.getElementById('screen-intro'),
    quiz: document.getElementById('screen-quiz'),
    loading: document.getElementById('screen-loading'),
    result: document.getElementById('screen-result')
  };

  const el = {
    btnStart: document.getElementById('btn-start'),
    stepLabel: document.getElementById('quiz-step-label'),
    quizTheme: document.getElementById('quiz-theme'),
    progressTrack: document.getElementById('quiz-progress-track'),
    progressFill: document.getElementById('quiz-progress-fill'),
    questionTitle: document.getElementById('question-title'),
    questionDesc: document.getElementById('question-desc'),
    choicesContainer: document.getElementById('choices-container'),
    freeText: document.getElementById('free-text'),
    charCount: document.getElementById('char-count'),
    quizError: document.getElementById('quiz-error'),
    btnPrev: document.getElementById('btn-prev'),
    btnNext: document.getElementById('btn-next'),
    btnNextLabel: document.getElementById('btn-next-label'),
    loadingMessage: document.getElementById('loading-message'),
    resultContent: document.getElementById('result-content'),
    resultFallback: document.getElementById('result-fallback'),
    resultTitle: document.getElementById('result-title'),
    resultCoordPill: document.getElementById('result-coord-pill'),
    quadrantCanvas: document.getElementById('quadrant-canvas'),
    valDominance: document.getElementById('val-dominance'),
    valSubmission: document.getElementById('val-submission'),
    valProactivity: document.getElementById('val-proactivity'),
    valReactivity: document.getElementById('val-reactivity'),
    barDominance: document.getElementById('bar-dominance'),
    barSubmission: document.getElementById('bar-submission'),
    barProactivity: document.getElementById('bar-proactivity'),
    barReactivity: document.getElementById('bar-reactivity'),
    resultAnalysis: document.getElementById('result-analysis'),
    resultCompatibility: document.getElementById('result-compatibility'),
    btnSavePng: document.getElementById('btn-save-png'),
    btnShareX: document.getElementById('btn-share-x'),
    btnRetry: document.getElementById('btn-retry'),
    fallbackEyebrow: document.getElementById('fallback-eyebrow'),
    fallbackTitle: document.getElementById('fallback-title'),
    fallbackMessage: document.getElementById('fallback-message'),
    fallbackDetail: document.getElementById('fallback-detail'),
    btnFallbackRetry: document.getElementById('btn-fallback-retry'),
    btnFallbackBack: document.getElementById('btn-fallback-back'),
    toast: document.getElementById('toast')
  };

  function showScreen(name) {
    Object.entries(screens).forEach(([key, node]) => {
      const isTarget = key === name;
      node.hidden = !isTarget;
      node.classList.toggle('is-active', isTarget);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderQuestion() {
    const idx = state.currentIndex;
    const total = state.activeQuestions.length;
    const q = state.activeQuestions[idx];
    const saved = state.answers[idx];

    el.stepLabel.textContent = `Q 0${idx + 1} / 0${total}`;
    el.quizTheme.textContent = q.theme;
    el.progressTrack.setAttribute('aria-valuenow', String(idx + 1));
    el.progressFill.style.width = `${((idx + 1) / total) * 100}%`;

    el.questionTitle.textContent = q.title;
    el.questionDesc.textContent = q.desc;

    el.choicesContainer.innerHTML = '';
    const keys = ['A', 'B', 'C', 'D'];
    q.choices.forEach((choiceText, choiceIdx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-btn';
      btn.setAttribute('role', 'radio');
      const isSelected = saved.choiceIndex === choiceIdx;
      btn.setAttribute('aria-checked', String(isSelected));
      if (isSelected) btn.classList.add('is-selected');

      const keySpan = document.createElement('span');
      keySpan.className = 'choice-key';
      keySpan.textContent = keys[choiceIdx];

      const textSpan = document.createElement('span');
      textSpan.textContent = choiceText;

      btn.appendChild(keySpan);
      btn.appendChild(textSpan);

      btn.addEventListener('click', () => {
        state.answers[idx].choiceIndex = choiceIdx;
        hideQuizError();
        renderQuestion();
      });

      el.choicesContainer.appendChild(btn);
    });

    el.freeText.value = saved.freeText;
    el.charCount.textContent = String(saved.freeText.length);
    hideQuizError();

    el.btnPrev.disabled = idx === 0;
    el.btnNextLabel.textContent =
      idx === total - 1 ? '診断結果を見る' : '次の質問へ';
  }

  function showQuizError(msg) {
    el.quizError.textContent = msg;
    el.quizError.hidden = false;
  }

  function hideQuizError() {
    el.quizError.hidden = true;
    el.quizError.textContent = '';
  }

  function startLoadingCycle() {
    let step = 0;
    el.loadingMessage.textContent = LOADING_MESSAGES[0];
    clearInterval(state.loadingTimer);
    state.loadingTimer = setInterval(() => {
      step = (step + 1) % LOADING_MESSAGES.length;
      el.loadingMessage.textContent = LOADING_MESSAGES[step];
    }, 2400);
  }

  function stopLoadingCycle() {
    clearInterval(state.loadingTimer);
    state.loadingTimer = null;
  }

  function clamp(num, min, max) {
    return Math.max(min, Math.min(max, num));
  }

  function formatSigned(val) {
    return val > 0 ? `+${val}` : `${val}`;
  }

  /**
   * 5問の回答をまとめて /api/diagnose へ1回だけ送信
   */
  async function submitDiagnosis() {
    showScreen('loading');
    startLoadingCycle();

    const payload = {
      answers: state.activeQuestions.map((q, idx) => {
        const ans = state.answers[idx];
        return {
          question: q.title,
          selected: ans.choiceIndex !== null ? q.choices[ans.choiceIndex] : '',
          freeText: ans.freeText.trim()
        };
      })
    };

    try {
      const res = await fetch('/api/diagnose', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok || data.error) {
        stopLoadingCycle();
        renderFallback({
          errorCode: data.error || `HTTP_${res.status}`,
          status: data.status || res.status,
          title: data.title,
          message: data.message,
          detail: data.detail
        });
        return;
      }

      const normalized = {
        title: String(data.title || '静謐な夜の観測者'),
        dominance: clamp(Math.round(Number(data.dominance) || 0), 0, 100),
        submission: clamp(Math.round(Number(data.submission) || 0), 0, 100),
        proactivity: clamp(Math.round(Number(data.proactivity) || 0), 0, 100),
        reactivity: clamp(Math.round(Number(data.reactivity) || 0), 0, 100),
        analysis: String(data.analysis || ''),
        compatibility: String(data.compatibility || '')
      };

      state.result = normalized;
      stopLoadingCycle();
      renderResult(normalized);
    } catch (err) {
      stopLoadingCycle();
      renderFallback({
        errorCode: 'NETWORK_ERROR',
        status: 0,
        title: 'カウンターとの通信が途切れてしまったよ',
        message: '通信状況が不安定なようだね。少し待ってからもう一度試してみておくれ。',
        detail: String(err?.message || 'Network error')
      });
    }
  }

  function renderFallback(info = {}) {
    el.resultContent.hidden = true;
    el.resultFallback.hidden = false;

    const isCapacity = info.errorCode === 'CAPACITY_REACHED';
    el.fallbackEyebrow.textContent = isCapacity ? 'CLOSED FOR TONIGHT' : 'TROUBLE AT THE BAR';
    el.fallbackTitle.textContent =
      info.title || (isCapacity ? '本日のカウンセリングは満員です' : '診断中にエラーが発生しました');
    el.fallbackMessage.textContent =
      info.message ||
      (isCapacity
        ? '本日のカウンセリングは満員です（翌朝9時にリセットされます）。\nまた明日の夜、静かなカウンターで待っているよ。'
        : '一時的なエラーが発生したようだ。もう一度試してみておくれ。');

    if (!isCapacity && (info.detail || info.status)) {
      const parts = [];
      if (info.status) parts.push(`HTTP ${info.status}`);
      if (info.errorCode) parts.push(info.errorCode);
      if (info.detail) parts.push(info.detail);
      el.fallbackDetail.textContent = parts.join(' / ');
      el.fallbackDetail.hidden = false;
    } else {
      el.fallbackDetail.textContent = '';
      el.fallbackDetail.hidden = true;
    }

    el.btnFallbackRetry.hidden = isCapacity;
    showScreen('result');
  }

  function renderResult(result) {
    el.resultFallback.hidden = true;
    el.resultContent.hidden = false;

    const x = clamp(result.dominance - result.submission, -100, 100);
    const y = clamp(result.proactivity - result.reactivity, -100, 100);

    el.resultTitle.textContent = result.title;
    const xLabel = x >= 0 ? `Dom ${formatSigned(x)}` : `Sub ${formatSigned(x)}`;
    const yLabel = y >= 0 ? `Sadism ${formatSigned(y)}` : `Masochism ${formatSigned(y)}`;
    el.resultCoordPill.textContent = `X: ${xLabel}  /  Y: ${yLabel}`;

    el.valDominance.textContent = `${result.dominance}%`;
    el.valSubmission.textContent = `${result.submission}%`;
    el.valProactivity.textContent = `${result.proactivity}%`;
    el.valReactivity.textContent = `${result.reactivity}%`;

    // アニメーションのため一旦0にしてから幅を設定
    el.barDominance.style.width = '0%';
    el.barSubmission.style.width = '0%';
    el.barProactivity.style.width = '0%';
    el.barReactivity.style.width = '0%';

    el.resultAnalysis.textContent = result.analysis;
    el.resultCompatibility.textContent = result.compatibility;

    // X シェアリンク更新（リダイレクトなしの x.com/intent/post?text=... を使用）
    const shareUrl = window.location.origin + window.location.pathname;
    const fullShareText =
      `BAR TOURYU 深層特性カウンセリング結果\n` +
      `【${result.title}】\n` +
      `支配欲 ${result.dominance}% / 被支配欲 ${result.submission}% / 能動性 ${result.proactivity}% / 受動性 ${result.reactivity}%\n` +
      `座標: (${xLabel}, ${yLabel})\n` +
      `#touryu_sm #SM診断\n` +
      `${shareUrl}`;

    state.shareFullText = fullShareText;
    el.btnShareX.href = `https://x.com/intent/post?text=${encodeURIComponent(fullShareText)}`;

    showScreen('result');

    drawQuadrantMap(el.quadrantCanvas, x, y);
    prepareResultCardAssets();

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        el.barDominance.style.width = `${result.dominance}%`;
        el.barSubmission.style.width = `${result.submission}%`;
        el.barProactivity.style.width = `${result.proactivity}%`;
        el.barReactivity.style.width = `${result.reactivity}%`;
      });
    });
  }

  /**
   * LUNA風 方眼紙2次元象限マップを任意のCanvas領域に描画
   */
  function drawQuadrantIntoContext(ctx, originX, originY, size, coordX, coordY) {
    const pad = Math.round(size * 0.115);
    const plotX = originX + pad;
    const plotY = originY + pad;
    const plotSize = size - pad * 2;
    const centerX = plotX + plotSize / 2;
    const centerY = plotY + plotSize / 2;

    ctx.save();

    // 背景
    const bgGrad = ctx.createRadialGradient(
      centerX,
      centerY,
      plotSize * 0.05,
      centerX,
      centerY,
      size * 0.65
    );
    bgGrad.addColorStop(0, '#14182b');
    bgGrad.addColorStop(1, '#090b14');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(originX, originY, size, size);

    // 4象限のほのかな色分け
    const half = plotSize / 2;
    ctx.fillStyle = 'rgba(224, 62, 99, 0.055)'; // 右上: Dom + Sadism
    ctx.fillRect(centerX, plotY, half, half);
    ctx.fillStyle = 'rgba(212, 163, 89, 0.045)'; // 左上: Sub + Sadism
    ctx.fillRect(plotX, plotY, half, half);
    ctx.fillStyle = 'rgba(124, 92, 255, 0.055)'; // 左下: Sub + Masochism
    ctx.fillRect(plotX, centerY, half, half);
    ctx.fillStyle = 'rgba(72, 191, 227, 0.045)'; // 右下: Dom + Masochism
    ctx.fillRect(centerX, centerY, half, half);

    // 方眼紙グリッド（10刻み：20分割）
    const steps = 20;
    for (let i = 0; i <= steps; i++) {
      const ratio = i / steps;
      const gx = plotX + plotSize * ratio;
      const gy = plotY + plotSize * ratio;
      const isMajor = i % 5 === 0;
      const isCenter = i === steps / 2;

      if (isCenter) continue;

      ctx.strokeStyle = isMajor
        ? 'rgba(255, 255, 255, 0.16)'
        : 'rgba(255, 255, 255, 0.055)';
      ctx.lineWidth = isMajor ? 1.2 : 0.8;

      ctx.beginPath();
      ctx.moveTo(gx, plotY);
      ctx.lineTo(gx, plotY + plotSize);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(plotX, gy);
      ctx.lineTo(plotX + plotSize, gy);
      ctx.stroke();
    }

    // 外枠
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.24)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(plotX, plotY, plotSize, plotSize);

    // 中心軸（X・Y）
    ctx.strokeStyle = 'rgba(212, 163, 89, 0.65)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(plotX, centerY);
    ctx.lineTo(plotX + plotSize, centerY);
    ctx.moveTo(centerX, plotY);
    ctx.lineTo(centerX, plotY + plotSize);
    ctx.stroke();

    // 象限の透かしラベル
    ctx.font = `600 ${Math.round(size * 0.022)}px "JetBrains Mono", monospace`;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.18)';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('DOM × S', centerX + half * 0.5, plotY + half * 0.5);
    ctx.fillText('SUB × S', plotX + half * 0.5, plotY + half * 0.5);
    ctx.fillText('SUB × M', plotX + half * 0.5, centerY + half * 0.5);
    ctx.fillText('DOM × M', centerX + half * 0.5, centerY + half * 0.5);

    // 軸ラベル（上: Sadism / 下: Masochism / 左: Sub / 右: Dom）
    const labelFontSize = Math.round(size * 0.027);
    const subFontSize = Math.round(size * 0.02);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // 上: Sadism（加虐）
    ctx.font = `600 ${labelFontSize}px "JetBrains Mono", monospace`;
    ctx.fillStyle = '#f2be6b';
    ctx.fillText('Sadism', centerX, originY + pad * 0.36);
    ctx.font = `400 ${subFontSize}px "Noto Sans JP", sans-serif`;
    ctx.fillStyle = 'rgba(242, 190, 107, 0.78)';
    ctx.fillText('加虐', centerX, originY + pad * 0.72);

    // 下: Masochism（被虐）
    ctx.font = `600 ${labelFontSize}px "JetBrains Mono", monospace`;
    ctx.fillStyle = '#6ad7ec';
    ctx.fillText('Masochism', centerX, plotY + plotSize + pad * 0.38);
    ctx.font = `400 ${subFontSize}px "Noto Sans JP", sans-serif`;
    ctx.fillStyle = 'rgba(106, 215, 236, 0.78)';
    ctx.fillText('被虐', centerX, plotY + plotSize + pad * 0.74);

    // 左: Sub（従属）
    ctx.save();
    ctx.translate(originX + pad * 0.45, centerY);
    ctx.rotate(-Math.PI / 2);
    ctx.font = `600 ${labelFontSize}px "JetBrains Mono", monospace`;
    ctx.fillStyle = '#a98bff';
    ctx.fillText('Sub (従属)', 0, 0);
    ctx.restore();

    // 右: Dom（支配）
    ctx.save();
    ctx.translate(plotX + plotSize + pad * 0.55, centerY);
    ctx.rotate(Math.PI / 2);
    ctx.font = `600 ${labelFontSize}px "JetBrains Mono", monospace`;
    ctx.fillStyle = '#ff6b8b';
    ctx.fillText('Dom (支配)', 0, 0);
    ctx.restore();

    // プロット位置（X: -100..+100, Y: -100..+100）
    const px = centerX + (clamp(coordX, -100, 100) / 100) * half;
    const py = centerY - (clamp(coordY, -100, 100) / 100) * half;

    // 十字ガイド線
    ctx.save();
    ctx.setLineDash([5, 5]);
    ctx.strokeStyle = 'rgba(224, 62, 99, 0.55)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(px, plotY);
    ctx.lineTo(px, plotY + plotSize);
    ctx.moveTo(plotX, py);
    ctx.lineTo(plotX + plotSize, py);
    ctx.stroke();
    ctx.restore();

    // ピンの発光オーラ
    const aura = ctx.createRadialGradient(px, py, 2, px, py, size * 0.075);
    aura.addColorStop(0, 'rgba(255, 77, 121, 0.75)');
    aura.addColorStop(0.5, 'rgba(224, 62, 99, 0.25)');
    aura.addColorStop(1, 'rgba(224, 62, 99, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(px, py, size * 0.075, 0, Math.PI * 2);
    ctx.fill();

    // ハート型ピン描画
    drawHeartPin(ctx, px, py, size * 0.032);

    ctx.restore();
  }

  function drawHeartPin(ctx, x, y, r) {
    ctx.save();
    ctx.translate(x, y - r * 0.15);
    ctx.beginPath();
    ctx.moveTo(0, r * 0.85);
    ctx.bezierCurveTo(-r * 1.25, r * 0.05, -r * 1.15, -r * 0.95, 0, -r * 0.3);
    ctx.bezierCurveTo(r * 1.15, -r * 0.95, r * 1.25, r * 0.05, 0, r * 0.85);
    ctx.closePath();

    ctx.shadowColor = 'rgba(255, 64, 112, 0.95)';
    ctx.shadowBlur = 16;
    ctx.fillStyle = '#ff3b6b';
    ctx.fill();

    ctx.shadowBlur = 0;
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#fff5f7';
    ctx.stroke();
    ctx.restore();
  }

  function drawQuadrantMap(canvas, coordX, coordY) {
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawQuadrantIntoContext(ctx, 0, 0, canvas.width, coordX, coordY);
  }

  /**
   * 結果カード（2Dマップ＋タイプ名＋4軸スコア）の Canvas を生成
   */
  function buildResultCardCanvas() {
    if (!state.result) return null;
    const r = state.result;
    const x = clamp(r.dominance - r.submission, -100, 100);
    const y = clamp(r.proactivity - r.reactivity, -100, 100);

    const W = 1080;
    const H = 1380;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    // 背景
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#0a0c16');
    bg.addColorStop(0.5, '#111426');
    bg.addColorStop(1, '#080910');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // 淡いネオングロー
    const glow1 = ctx.createRadialGradient(W * 0.85, H * 0.1, 20, W * 0.85, H * 0.1, 420);
    glow1.addColorStop(0, 'rgba(224, 62, 99, 0.28)');
    glow1.addColorStop(1, 'rgba(224, 62, 99, 0)');
    ctx.fillStyle = glow1;
    ctx.fillRect(0, 0, W, H);

    const glow2 = ctx.createRadialGradient(W * 0.15, H * 0.9, 20, W * 0.15, H * 0.9, 440);
    glow2.addColorStop(0, 'rgba(124, 92, 255, 0.24)');
    glow2.addColorStop(1, 'rgba(124, 92, 255, 0)');
    ctx.fillStyle = glow2;
    ctx.fillRect(0, 0, W, H);

    // 外枠
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.lineWidth = 2;
    ctx.strokeRect(36, 36, W - 72, H - 72);

    // ヘッダー
    ctx.textAlign = 'center';
    ctx.fillStyle = '#d4a359';
    ctx.font = '600 22px "JetBrains Mono", monospace';
    ctx.fillText('BAR TOURYU  //  S/M・DOM/SUB ANALYSIS', W / 2, 102);

    // タイプ名（長い場合は自動折り返し）
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 46px "Shippori Mincho", serif';
    const titleLines = wrapJapaneseText(ctx, r.title, W - 160);
    let titleY = 178;
    titleLines.slice(0, 2).forEach((line) => {
      ctx.fillText(line, W / 2, titleY);
      titleY += 58;
    });

    // 座標テキスト
    const xLabel = x >= 0 ? `Dom ${formatSigned(x)}` : `Sub ${formatSigned(x)}`;
    const yLabel = y >= 0 ? `Sadism ${formatSigned(y)}` : `Masochism ${formatSigned(y)}`;
    ctx.fillStyle = '#f2be6b';
    ctx.font = '600 24px "JetBrains Mono", monospace';
    ctx.fillText(`COORDINATE:  ${xLabel}  /  ${yLabel}`, W / 2, titleY + 12);

    // 2D象限マップ
    const mapSize = 620;
    const mapX = (W - mapSize) / 2;
    const mapY = titleY + 46;
    drawQuadrantIntoContext(ctx, mapX, mapY, mapSize, x, y);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.18)';
    ctx.lineWidth = 2;
    ctx.strokeRect(mapX, mapY, mapSize, mapSize);

    // 4軸スコアバー
    const metrics = [
      { label: '支配欲 (Dominance)', value: r.dominance, color: '#ff4d79' },
      { label: '被支配欲 (Submission)', value: r.submission, color: '#9d7bff' },
      { label: '能動性 (Proactivity / S)', value: r.proactivity, color: '#f2be6b' },
      { label: '受動性 (Reactivity / M)', value: r.reactivity, color: '#5ce1e6' }
    ];

    const barLeft = 110;
    const barWidth = W - 220;
    let curY = mapY + mapSize + 72;

    metrics.forEach((m) => {
      ctx.textAlign = 'left';
      ctx.fillStyle = '#eef0f7';
      ctx.font = '500 24px "Noto Sans JP", sans-serif';
      ctx.fillText(m.label, barLeft, curY);

      ctx.textAlign = 'right';
      ctx.fillStyle = m.color;
      ctx.font = '600 24px "JetBrains Mono", monospace';
      ctx.fillText(`${m.value}%`, barLeft + barWidth, curY);

      const trackY = curY + 16;
      const trackH = 16;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
      roundRectPath(ctx, barLeft, trackY, barWidth, trackH, 8);
      ctx.fill();

      const fillW = Math.max(12, (barWidth * m.value) / 100);
      ctx.fillStyle = m.color;
      roundRectPath(ctx, barLeft, trackY, fillW, trackH, 8);
      ctx.fill();

      curY += 74;
    });

    // フッター
    ctx.textAlign = 'center';
    ctx.fillStyle = '#7e86a0';
    ctx.font = '400 20px "JetBrains Mono", monospace';
    ctx.fillText(window.location.host || 'touryu-sm.pages.dev', W / 2, H - 68);

    return canvas;
  }

  /**
   * 結果カード PNG を Blob / File として生成
   */
  function createResultCardBlob() {
    const canvas = buildResultCardCanvas();
    if (!canvas) return Promise.resolve(null);
    return new Promise((resolve) => {
      canvas.toBlob((blob) => resolve(blob), 'image/png');
    });
  }

  async function prepareResultCardAssets() {
    state.cardBlob = null;
    state.cardFile = null;
    const blob = await createResultCardBlob();
    if (!blob) return null;
    state.cardBlob = blob;
    if (typeof File === 'function') {
      state.cardFile = new File([blob], 'bar-touryu-result.png', { type: 'image/png' });
    }
    return { blob: state.cardBlob, file: state.cardFile };
  }

  function downloadBlobAsPng(blob) {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.download = `bar-touryu-result-${Date.now()}.png`;
    link.href = url;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }

  /**
   * 結果カードをPNG画像として保存
   */
  async function exportResultCardPng() {
    const blob = state.cardBlob || (await createResultCardBlob());
    if (!blob) return;
    downloadBlobAsPng(blob);
    showToast('結果カードをPNG画像として保存しました');
  }

  function wrapJapaneseText(ctx, text, maxWidth) {
    const lines = [];
    let current = '';
    for (const ch of text) {
      if (ctx.measureText(current + ch).width > maxWidth && current.length > 0) {
        lines.push(current);
        current = ch;
      } else {
        current += ch;
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  function showToast(message) {
    if (!el.toast) return;
    el.toast.textContent = message;
    el.toast.hidden = false;
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => {
      el.toast.hidden = true;
    }, 3600);
  }

  function canNativeShareFile(file) {
    if (!file || typeof navigator.share !== 'function' || typeof navigator.canShare !== 'function') {
      return false;
    }
    try {
      return navigator.canShare({ files: [file] });
    } catch {
      return false;
    }
  }

  async function copyImageOrDownloadFallback() {
    const blob = state.cardBlob || (await createResultCardBlob());
    if (!blob) return;

    if (
      navigator.clipboard &&
      typeof navigator.clipboard.write === 'function' &&
      typeof ClipboardItem !== 'undefined'
    ) {
      try {
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
        showToast('画像をコピーしました！X の投稿画面で Ctrl+V で貼り付けできます');
        return;
      } catch {
        // 画像コピー失敗時は PNG ダウンロードへフォールバック
      }
    }

    downloadBlobAsPng(blob);
    showToast('結果カード画像を保存しました！X の投稿画面に添付してください');
  }

  function handleShareXClick(event) {
    if (!state.shareFullText) return;

    // 1. スマホ等（Web Share API でファイル共有可能）: 1タップで画像＋テキストを直接シェア
    if (canNativeShareFile(state.cardFile)) {
      event.preventDefault();
      // Facebook等、共有テキストが反映されないSNS向けに本文をクリップボードへも自動コピー
      try {
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          navigator.clipboard.writeText(state.shareFullText).catch(() => {});
        }
      } catch {
        // コピー失敗時もシェア処理自体は継続
      }
      navigator
        .share({
          files: [state.cardFile],
          text: state.shareFullText
        })
        .catch((err) => {
          if (err && err.name === 'AbortError') return;
          // キャンセル以外の失敗時は通常リンクへフォールバック
          copyImageOrDownloadFallback();
          window.location.href = el.btnShareX.href;
        });
      return;
    }

    // 2. PCブラウザ等: <a> の通常遷移で x.com/intent/post を開きつつ、画像をクリップボードへコピー（失敗時はPNG保存）
    copyImageOrDownloadFallback();
  }

  function resetAll() {
    initQuizSession();
    state.shareFullText = '';
    showScreen('intro');
  }

  // イベント登録
  el.btnStart.addEventListener('click', () => {
    initQuizSession();
    renderQuestion();
    showScreen('quiz');
  });

  el.freeText.addEventListener('input', () => {
    const val = el.freeText.value.slice(0, 120);
    state.answers[state.currentIndex].freeText = val;
    el.charCount.textContent = String(val.length);
    if (val.trim().length > 0) hideQuizError();
  });

  el.btnPrev.addEventListener('click', () => {
    if (state.currentIndex > 0) {
      state.currentIndex -= 1;
      renderQuestion();
    }
  });

  el.btnNext.addEventListener('click', () => {
    const current = state.answers[state.currentIndex];
    if (current.choiceIndex === null && current.freeText.trim().length === 0) {
      showQuizError('選択肢を1つ選ぶか、自由記述を入力してください。');
      return;
    }

    if (state.currentIndex < state.activeQuestions.length - 1) {
      state.currentIndex += 1;
      renderQuestion();
    } else {
      submitDiagnosis();
    }
  });

  el.btnSavePng.addEventListener('click', exportResultCardPng);
  el.btnShareX.addEventListener('click', handleShareXClick);
  el.btnRetry.addEventListener('click', resetAll);
  el.btnFallbackRetry.addEventListener('click', submitDiagnosis);
  el.btnFallbackBack.addEventListener('click', resetAll);
})();
