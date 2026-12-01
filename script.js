(() => {
  "use strict";

  // ================= 基礎外觀選項 =================
  const SKIN_TONES = [
    { id: "fair", name: "白皙膚色", fill: "#fce2cf", shade: "#ecc2a8" },
    { id: "warm", name: "暖杏膚色", fill: "#f4cca9", shade: "#dfa97f" },
    { id: "honey", name: "蜂蜜膚色", fill: "#e3ae7e", shade: "#c58b59" },
    { id: "tan", name: "陽光小麥", fill: "#c88a58", shade: "#a76c3f" },
    { id: "cocoa", name: "可可深膚", fill: "#8f5938", shade: "#704226" }
  ];

  const HAIR_COLORS = [
    { id: "black", name: "墨黑色", fill: "#282429", highlight: "#4a434d" },
    { id: "brown", name: "栗子棕", fill: "#69412a", highlight: "#8b5c40" },
    { id: "amber", name: "焦糖橘", fill: "#b86228", highlight: "#d98245" },
    { id: "blonde", name: "向日葵金", fill: "#dfb14b", highlight: "#f4cf75" },
    { id: "silver", name: "銀灰白", fill: "#c5cad3", highlight: "#e2e6ed" },
    { id: "berry", name: "莓果紫", fill: "#84487e", highlight: "#a869a2" }
  ];

  const HAIR_STYLES = [
    { id: "bob", name: "齊耳短髮", icon: "👩" },
    { id: "short", name: "俐落短髮", icon: "🧑" },
    { id: "ponytail", name: "高馬尾", icon: "👱" },
    { id: "buns", name: "雙丸子頭", icon: "👧" },
    { id: "wavy", name: "波浪長髮", icon: "〰️" },
    { id: "sidepart", name: "旁分紳士", icon: "✨" }
  ];

  const EXPRESSIONS = [
    { id: "smile", name: "微笑", icon: "😊" },
    { id: "wink", name: "眨眼", icon: "😉" },
    { id: "calm", name: "優雅", icon: "😌" },
    { id: "surprised", name: "驚訝", icon: "😮" },
    { id: "cool", name: "酷酷", icon: "😎" },
    { id: "shy", name: "害羞", icon: "😳" }
  ];

  // ================= 自由衣櫥道具（全分類可任意混搭） =================
  const WARDROBE_ITEMS = {
    headwear: [
      { id: "none", name: "無頭飾", icon: "🚫", hint: "露出一頭秀髮" },
      { id: "turban_pearl", name: "藍毛巾＋黃頭巾", icon: "🧕", hint: "居家頭巾綁法" },
      { id: "black_band", name: "黑色細髮帶", icon: "➰", hint: "文藝復興額飾" },
      { id: "maid_cap", name: "白色女僕頭巾", icon: "🎀", hint: "古典折疊白布巾" },
      { id: "beret", name: "畫家貝雷帽", icon: "🎨", hint: "街頭藝術家感" },
      { id: "red_cap", name: "紅色棒球帽", icon: "🧢", hint: "運動風混搭" },
      { id: "gray_hat", name: "灰色氈帽", icon: "🎩", hint: "復古紳士帽" },
      { id: "gold_crown", name: "金色小皇冠", icon: "👑", hint: "派對王者風" }
    ],
    facewear: [
      { id: "none", name: "無耳飾／臉飾", icon: "🚫", hint: "自然清爽面容" },
      { id: "pearl_ball", name: "白色乒乓球耳環", icon: "⚪", hint: "居家圓球耳飾" },
      { id: "sunglasses", name: "黑色酷墨鏡", icon: "🕶️", hint: "瞬間變潮人" },
      { id: "round_glasses", name: "文青圓框眼鏡", icon: "👓", hint: "博物館小學者" },
      { id: "star_patch", name: "臉頰星星貼紙", icon: "⭐", hint: "活潑可愛點綴" }
    ],
    outfit: [
      { id: "casual_tee", name: "簡約居家白 T", icon: "👕", hint: "基礎穿搭上衣" },
      { id: "yellow_coat", name: "土黃色外套", icon: "🧥", hint: "搭配白色翻領" },
      { id: "renaissance_gown", name: "深紅文藝復興服", icon: "👘", hint: "典雅刺繡袖口" },
      { id: "maid_apron", name: "黃衣藍圍裙", icon: "👗", hint: "復古居家工作服" },
      { id: "striped_shirt", name: "藍白條紋衫", icon: "⚓", hint: "法式藝術感" },
      { id: "detective_coat", name: "卡其偵探風衣", icon: "🕵️", hint: "鑑定師專屬服" }
    ],
    necklace: [
      { id: "none", name: "無項鍊", icon: "🚫", hint: "簡約頸部線條" },
      { id: "black_beads", name: "黑珠項鍊", icon: "📿", hint: "繞兩圈復古珠鍊" },
      { id: "pearl_strand", name: "珍珠項鍊", icon: "🫧", hint: "圓潤優雅光澤" },
      { id: "gold_medal", name: "閃亮金牌獎牌", icon: "🏅", hint: "比賽冠軍配件" },
      { id: "red_scarf", name: "紅色小領巾", icon: "🔺", hint: "童軍活力風" }
    ],
    handprop: [
      { id: "none", name: "空手姿勢", icon: "🙌", hint: "專注擺出表情" },
      { id: "white_cat", name: "懷中白色小貓", icon: "🐱", hint: "毛茸茸居家萌寵" },
      { id: "milk_pitcher", name: "水壺倒牛奶", icon: "🥛", hint: "倒出白色奶柱" },
      { id: "palette_brush", name: "調色盤與畫筆", icon: "🎨", hint: "畫家必備工具" },
      { id: "violin", name: "木質小提琴", icon: "🎻", hint: "古典音樂氣質" },
      { id: "clay_jug", name: "陶土大牛奶壺", icon: "🏺", hint: "靜物擺拍道具" }
    ],
    tableprop: [
      { id: "none", name: "純人物特寫", icon: "🖼️", hint: "不放桌面物品" },
      { id: "bread_basket", name: "法國麵包籃", icon: "🥖", hint: "溫馨餐桌靜物" },
      { id: "sunflowers", name: "向日葵花瓶", icon: "🌻", hint: "明亮色彩點綴" },
      { id: "apple_bowl", name: "紅蘋果靜物盤", icon: "🍎", hint: "畫室寫生水果" },
      { id: "laptop", name: "筆記型電腦", icon: "💻", hint: "現代居家混搭" }
    ]
  };

  const BACKGROUNDS = [
    { id: "dark_navy", name: "深邃畫室藍", bg: "#17253b", accent: "#223859" },
    { id: "olive_dark", name: "古典墨綠牆", bg: "#1f3529", accent: "#2d4c3b" },
    { id: "sunlit_room", name: "暖陽窗邊牆", bg: "#e2d1b2", accent: "#f6ebd6" },
    { id: "museum_cream", name: "美術館米白", bg: "#efe6d5", accent: "#faf5eb" },
    { id: "sunset_coral", name: "夕陽暖橘紅", bg: "#d97b59", accent: "#eb9d7d" },
    { id: "lavender_night", name: "夢幻暮光紫", bg: "#413763", accent: "#5b4f86" }
  ];

  const FRAMES = [
    { id: "navy", name: "典雅藍金框" },
    { id: "gold", name: "美術館金框" },
    { id: "wood", name: "溫潤木質框" },
    { id: "rose", name: "可愛莓粉框" }
  ];

  // ================= 3 大關卡資料（保留原題庫與解析） =================
  const STAGES = [
    {
      id: "pearl",
      title: "《戴珍珠耳環的少女》",
      meta: "維梅爾（荷蘭）｜寫實肖像・少道具",
      missionHint: "觀察左側畫作的頭飾、耳飾與服裝色彩，自由挑選道具幫小人變裝吧！",
      recommendedBg: "dark_navy",
      matchesCheck: [
        { key: "headwear", value: "turban_pearl", label: "藍毛巾＋黃頭巾" },
        { key: "facewear", value: "pearl_ball", label: "白色乒乓球耳環" },
        { key: "outfit", value: "yellow_coat", label: "土黃色外套" }
      ],
      question: "依據文章第 3、4 段，為什麼《戴珍珠耳環的少女》在網路挑戰中特別受到歡迎？",
      options: [
        { text: "因為它是人物畫像且畫風接近現實，道具少、容易變裝還原", correct: true },
        { text: "因為這幅畫是現代照片，可以直接當手機桌布", correct: false },
        { text: "因為畫作筆觸模糊難辨，不需要注意構圖比例", correct: false },
        { text: "因為畫中出現許多廚房鍋具，家裡最容易找到", correct: false }
      ],
      explanation: "第 3、4 段說明多數人選擇人物畫像變裝，而畫風接近現實、物品少的畫作較容易高度還原。"
    },
    {
      id: "ermine",
      title: "《抱銀貂的女子》",
      meta: "達文西（義大利）｜文藝復興肖像",
      missionHint: "觀察左側畫作的額飾、項鍊與懷中動物，自由打造你的居家名畫造型！",
      recommendedBg: "olive_dark",
      matchesCheck: [
        { key: "headwear", value: "black_band", label: "黑色細髮帶" },
        { key: "necklace", value: "black_beads", label: "黑珠項鍊" },
        { key: "handprop", value: "white_cat", label: "懷中白色小貓" }
      ],
      question: "挑戰者用家裡的白貓代替銀貂並變裝拍照，這呼應文章第 3 段的哪一項說明？",
      options: [
        { text: "多數挑戰者選人物畫像，能用變裝將自身化為畫中模特", correct: true },
        { text: "模仿名畫一定要使用真實野生動物才能獲得高分", correct: false },
        { text: "人物畫像的構圖永遠比風景畫簡單、不需要道具", correct: false },
        { text: "只有文藝復興時期的畫作適合用寵物入鏡", correct: false }
      ],
      explanation: "第 3 段指出，大部分挑戰者選擇人物畫像進行模仿，是因為可以透過變裝把自己化為畫中的模特。"
    },
    {
      id: "milkmaid",
      title: "《倒牛奶的女僕》",
      meta: "維梅爾（荷蘭）｜多道具複雜構圖",
      missionHint: "觀察左側畫作的人物穿著、手中動作與桌面物品，盡情混搭屬於你的版本吧！",
      recommendedBg: "sunlit_room",
      matchesCheck: [
        { key: "headwear", value: "maid_cap", label: "白色女僕頭巾" },
        { key: "outfit", value: "maid_apron", label: "黃衣藍圍裙" },
        { key: "handprop", value: "milk_pitcher", label: "水壺倒牛奶" },
        { key: "tableprop", value: "bread_basket", label: "法國麵包籃" }
      ],
      question: "依據第 3 段標準，為什麼《倒牛奶的女僕》比《戴珍珠耳環的少女》更難模仿？",
      options: [
        { text: "因為畫中物品較多、構圖較複雜，要準備更多道具並留意擺放與拍攝角度", correct: true },
        { text: "因為這幅畫是抽象幾何畫，沒有任何具體物品可以尋找", correct: false },
        { text: "因為畫中人物閉著眼睛，拍照時容易眨眼失敗", correct: false },
        { text: "因為這幅畫只在夜晚展出，白天無法觀察細節", correct: false }
      ],
      explanation: "第 3 段說明畫作物品越多、構圖越複雜，就需要更多道具並注意遠近、大小與構圖比例。"
    }
  ];

  const BOSS_DATA = {
    paintings: [
      { id: "pearl", title: "《戴珍珠耳環的少女》", sub: "寫實肖像", correct: false },
      { id: "felt_hat", title: "《戴灰氈帽的自畫像》", sub: "筆觸朦朧", correct: false },
      { id: "bust_woman", title: "《一個女人的半身像》", sub: "立體派變形", correct: true }
    ],
    question: "請選出這幅畫極難模仿的主要原因（依據文章第 4 段）：",
    options: [
      { text: "因為這幅畫與現實差距極大、造型高度變形，幾乎無法用真實道具還原", correct: true },
      { text: "因為畫布尺寸太大，無法在一般房間裡拍照", correct: false },
      { text: "因為畫作年代太新，還沒有公開在網路上", correct: false }
    ],
    correctExplanation: "闖關成功！第 4 段指出，與現實差距很大的作品（如畢卡索《一個女人的半身像》）在現實中最難還原，因此鮮少有人嘗試。",
    wrongExplanation: "提示：第 4 段提到，模仿挑戰著重「高度還原」，與現實差距極大的作品最難用道具模仿。"
  };

  // ================= 遊戲狀態 =================
  const TOTAL_SECONDS = 300;
  let state = {
    stageIndex: 0,
    hearts: 0,
    correctCount: 0,
    remainingSeconds: TOTAL_SECONDS,
    timerId: null,
    soundEnabled: true,
    activeTab: "look",
    stageSnapshots: [],
    currentQuizOptions: [],
    bossPicked: false,
    bossQuizDone: false,
    character: createDefaultCharacter()
  };

  function createDefaultCharacter() {
    return {
      skin: "fair",
      hairColor: "brown",
      hairStyle: "bob",
      expression: "smile",
      headwear: "none",
      facewear: "none",
      outfit: "casual_tee",
      necklace: "none",
      handprop: "none",
      tableprop: "none",
      bg: "dark_navy",
      frame: "navy"
    };
  }

  // ================= Web Audio 輕快音效 =================
  let audioCtx = null;
  function playSound(type) {
    if (!state.soundEnabled) return;
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      if (!audioCtx) audioCtx = new AudioContextClass();
      if (audioCtx.state === "suspended") audioCtx.resume();

      const now = audioCtx.currentTime;
      const playTone = (freq, dur, delay = 0, wave = "triangle", vol = 0.08) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = wave;
        osc.frequency.setValueAtTime(freq, now + delay);
        gain.gain.setValueAtTime(vol, now + delay);
        gain.gain.exponentialRampToValueAtTime(0.001, now + delay + dur);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + delay);
        osc.stop(now + delay + dur);
      };

      if (type === "pop") {
        playTone(540, 0.07, 0, "sine", 0.07);
      } else if (type === "shutter") {
        playTone(880, 0.06, 0, "triangle", 0.07);
        playTone(620, 0.08, 0.06, "sine", 0.06);
      } else if (type === "correct") {
        playTone(523.25, 0.11, 0);
        playTone(659.25, 0.11, 0.09);
        playTone(783.99, 0.18, 0.18);
      } else if (type === "wrong") {
        playTone(300, 0.14, 0, "sawtooth", 0.05);
        playTone(240, 0.18, 0.12, "sawtooth", 0.05);
      } else if (type === "win") {
        [523, 659, 784, 1046].forEach((f, idx) => playTone(f, 0.18, idx * 0.1));
      }
    } catch {
      // 瀏覽器阻擋音效時靜默略過
    }
  }

  // ================= DOM 參照 =================
  const el = {
    screens: {
      lobby: document.getElementById("screen-lobby"),
      stage: document.getElementById("screen-stage"),
      boss: document.getElementById("screen-boss"),
      result: document.getElementById("screen-result")
    },
    hudStage: document.getElementById("hud-stage"),
    hudHearts: document.getElementById("hud-hearts"),
    hudTimer: document.getElementById("hud-timer"),
    statTimerBox: document.getElementById("stat-timer-box"),
    btnSound: document.getElementById("btn-sound"),
    btnHome: document.getElementById("btn-home"),
    btnStart: document.getElementById("btn-start"),
    lobbyPreview: document.getElementById("lobby-preview"),
    stagePaintingTitle: document.getElementById("stage-painting-title"),
    stagePaintingMeta: document.getElementById("stage-painting-meta"),
    stageCounter: document.getElementById("stage-counter"),
    referenceArt: document.getElementById("reference-art"),
    characterFrameWrap: document.getElementById("character-frame-wrap"),
    characterStage: document.getElementById("character-stage"),
    shutterFlash: document.getElementById("shutter-flash"),
    missionHintText: document.getElementById("mission-hint-text"),
    equippedTags: document.getElementById("equipped-tags"),
    btnDownloadArt: document.getElementById("btn-download-art"),
    stepDressup: document.getElementById("step-dressup"),
    stepQuiz: document.getElementById("step-quiz"),
    wardrobeTabs: document.getElementById("wardrobe-tabs"),
    wardrobeBody: document.getElementById("wardrobe-body"),
    btnRandomOutfit: document.getElementById("btn-random-outfit"),
    btnClearProps: document.getElementById("btn-clear-props"),
    btnSubmitDressup: document.getElementById("btn-submit-dressup"),
    dressupReviewBanner: document.getElementById("dressup-review-banner"),
    quizQuestion: document.getElementById("quiz-question"),
    quizOptions: document.getElementById("quiz-options"),
    quizFeedback: document.getElementById("quiz-feedback"),
    quizFeedbackTitle: document.getElementById("quiz-feedback-title"),
    quizFeedbackBody: document.getElementById("quiz-feedback-body"),
    quizNextWrap: document.getElementById("quiz-next-wrap"),
    btnNextStage: document.getElementById("btn-next-stage"),
    bossPaintingsGrid: document.getElementById("boss-paintings-grid"),
    bossPickFeedback: document.getElementById("boss-pick-feedback"),
    bossQuizSection: document.getElementById("boss-quiz-section"),
    bossQuizQuestion: document.getElementById("boss-quiz-question"),
    bossQuizOptions: document.getElementById("boss-quiz-options"),
    bossQuizFeedback: document.getElementById("boss-quiz-feedback"),
    bossFeedbackTitle: document.getElementById("boss-feedback-title"),
    bossFeedbackBody: document.getElementById("boss-feedback-body"),
    bossFinishWrap: document.getElementById("boss-finish-wrap"),
    btnFinishGame: document.getElementById("btn-finish-game"),
    resultRank: document.getElementById("result-rank"),
    resultHearts: document.getElementById("result-hearts"),
    resultAccuracy: document.getElementById("result-accuracy"),
    resultTime: document.getElementById("result-time"),
    showcaseGrid: document.getElementById("showcase-grid"),
    btnReplay: document.getElementById("btn-replay")
  };

  // ================= 工具函式 =================
  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function formatTime(sec) {
    const safe = Math.max(0, sec);
    const m = String(Math.floor(safe / 60)).padStart(2, "0");
    const s = String(safe % 60).padStart(2, "0");
    return `${m}:${s}`;
  }

  function findOption(list, id) {
    return list.find((item) => item.id === id) || list[0];
  }

  function showScreen(name) {
    Object.values(el.screens).forEach((node) => node.classList.remove("screen--active"));
    el.screens[name].classList.add("screen--active");
    el.btnHome.classList.toggle("hidden", name === "lobby");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function updateHUD(stageText) {
    if (stageText) el.hudStage.textContent = stageText;
    el.hudHearts.textContent = `❤️ ${state.hearts}`;
    el.hudTimer.textContent = formatTime(state.remainingSeconds);
    el.statTimerBox.classList.toggle("is-urgent", state.remainingSeconds <= 45 && state.timerId !== null);
  }

  function stopTimer() {
    if (state.timerId !== null) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
    el.statTimerBox.classList.remove("is-urgent");
  }

  function startTimer() {
    stopTimer();
    state.timerId = setInterval(() => {
      if (state.remainingSeconds > 0) {
        state.remainingSeconds -= 1;
        updateHUD();
      }
      if (state.remainingSeconds <= 0) {
        stopTimer();
      }
    }, 1000);
  }

  // ================= SVG 名畫原作繪製器 =================
  function renderReferencePaintingSVG(id) {
    if (id === "pearl") {
      return `
        <svg viewBox="0 0 240 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="戴珍珠耳環的少女">
          <rect width="240" height="300" fill="#121c2c" />
          <radialGradient id="refPearlGlow" cx="46%" cy="42%" r="52%">
            <stop offset="0%" stop-color="#2c4469" stop-opacity="0.7" />
            <stop offset="100%" stop-color="#101826" stop-opacity="0" />
          </radialGradient>
          <rect width="240" height="300" fill="url(#refPearlGlow)" />
          <!-- 黃色垂落頭巾 -->
          <path d="M132 108 Q166 130 162 208 L138 202 Q138 148 122 122 Z" fill="#e2b438" />
          <path d="M145 128 Q160 155 154 202" stroke="#b9891e" stroke-width="4" fill="none" />
          <!-- 外套與白領 -->
          <path d="M50 300 Q58 205 112 195 Q168 195 190 300 Z" fill="#9e7430" />
          <path d="M90 198 L108 228 L134 200 Z" fill="#f7f4eb" />
          <!-- 頸與臉 -->
          <rect x="98" y="156" width="28" height="44" rx="10" fill="#ecc4a4" />
          <ellipse cx="108" cy="128" rx="40" ry="48" fill="#f7d7bc" />
          <!-- 藍色頭巾 -->
          <path d="M64 120 Q68 62 114 60 Q158 62 162 114 Q142 98 112 98 Q82 98 64 120 Z" fill="#2c63a8" />
          <path d="M74 96 Q112 78 150 96" stroke="#4f8ad0" stroke-width="6" fill="none" stroke-linecap="round" />
          <!-- 五官 -->
          <ellipse cx="91" cy="124" rx="4.5" ry="5.5" fill="#2a1f1d" />
          <ellipse cx="116" cy="124" rx="4.5" ry="5.5" fill="#2a1f1d" />
          <circle cx="92.5" cy="122.5" r="1.5" fill="#fff" />
          <circle cx="117.5" cy="122.5" r="1.5" fill="#fff" />
          <path d="M99 138 Q102 141 105 138" stroke="#c89574" stroke-width="2.2" fill="none" stroke-linecap="round" />
          <path d="M95 151 Q104 156 113 151" stroke="#c96b63" stroke-width="3" fill="none" stroke-linecap="round" />
          <!-- 珍珠耳環 -->
          <circle cx="144" cy="147" r="9.5" fill="#fffefb" stroke="#d9d2c5" stroke-width="1.5" />
          <circle cx="141" cy="144" r="3" fill="#ffffff" />
        </svg>`;
    }
    if (id === "ermine") {
      return `
        <svg viewBox="0 0 240 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="抱銀貂的女子">
          <rect width="240" height="300" fill="#1e2823" />
          <path d="M62 126 Q62 66 118 64 Q170 68 172 132 L170 198 L72 198 Z" fill="#4b2c1d" />
          <!-- 深紅文藝復興服 -->
          <path d="M38 300 Q50 196 120 192 Q190 198 204 300 Z" fill="#8b2635" />
          <path d="M88 192 Q120 226 152 192" fill="#f3dfc1" />
          <!-- 臉與頸 -->
          <rect x="104" y="156" width="30" height="40" rx="10" fill="#eec7a5" />
          <ellipse cx="118" cy="124" rx="38" ry="46" fill="#f6d6ba" />
          <!-- 黑色細髮帶 -->
          <path d="M80 96 Q118 86 156 96" stroke="#18161a" stroke-width="4.5" fill="none" />
          <!-- 黑珠項鍊 -->
          <path d="M94 192 Q119 218 144 192" stroke="#222" stroke-width="4" stroke-dasharray="2 6" stroke-linecap="round" fill="none" />
          <!-- 五官 -->
          <circle cx="103" cy="122" r="4" fill="#2a1d17" />
          <circle cx="131" cy="122" r="4" fill="#2a1d17" />
          <path d="M111 146 Q118 150 125 146" stroke="#b9645a" stroke-width="2.5" fill="none" stroke-linecap="round" />
          <!-- 懷中銀貂 -->
          <ellipse cx="122" cy="242" rx="46" ry="24" fill="#f8f6f0" stroke="#dad3c5" stroke-width="2" />
          <circle cx="94" cy="222" r="14" fill="#f8f6f0" stroke="#dad3c5" stroke-width="2" />
          <polygon points="84,211 88,200 95,210" fill="#f8f6f0" />
          <polygon points="96,210 103,200 107,212" fill="#f8f6f0" />
          <circle cx="89" cy="221" r="2.2" fill="#222" />
          <circle cx="98" cy="221" r="2.2" fill="#222" />
          <circle cx="93" cy="226" r="2" fill="#d97b87" />
        </svg>`;
    }
    if (id === "milkmaid") {
      return `
        <svg viewBox="0 0 240 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="倒牛奶的女僕">
          <rect width="240" height="300" fill="#dfd0b4" />
          <!-- 左側窗戶與光線 -->
          <rect x="8" y="18" width="52" height="128" fill="#cde0eb" stroke="#856b4c" stroke-width="4" />
          <line x1="34" y1="18" x2="34" y2="146" stroke="#856b4c" stroke-width="3" />
          <line x1="8" y1="82" x2="60" y2="82" stroke="#856b4c" stroke-width="3" />
          <polygon points="60,20 220,160 220,250 60,145" fill="#fff8e3" opacity="0.32" />
          <!-- 女僕身體 -->
          <path d="M88 265 Q96 165 138 162 Q180 165 190 265 Z" fill="#e1b33c" />
          <path d="M98 205 Q138 195 178 205 L186 270 L90 270 Z" fill="#2b589c" />
          <!-- 頭與白頭巾 -->
          <circle cx="136" cy="116" r="32" fill="#f3caa7" />
          <path d="M100 112 Q104 70 138 70 Q172 72 174 118 L156 122 Q152 94 126 94 Q108 98 100 112 Z" fill="#faf8f2" stroke="#d5cfc2" stroke-width="2" />
          <circle cx="123" cy="118" r="3.5" fill="#2c211d" />
          <circle cx="145" cy="118" r="3.5" fill="#2c211d" />
          <path d="M128 132 Q135 136 141 132" stroke="#b96d5e" stroke-width="2.2" fill="none" />
          <!-- 桌面與麵包籃 -->
          <rect x="0" y="238" width="240" height="62" fill="#46694e" />
          <ellipse cx="76" cy="252" rx="34" ry="15" fill="#c78a47" stroke="#8d5c28" stroke-width="2" />
          <ellipse cx="66" cy="246" rx="14" ry="8" fill="#dfb06a" />
          <ellipse cx="86" cy="247" rx="13" ry="8" fill="#d39e54" />
          <!-- 陶壺與牛奶 -->
          <ellipse cx="146" cy="254" rx="22" ry="10" fill="#a86839" />
          <path d="M102 184 Q118 176 124 196 L112 208 Q98 202 102 184 Z" fill="#9c552b" />
          <path d="M121 196 Q135 218 144 252" stroke="#fffefb" stroke-width="6" stroke-linecap="round" fill="none" />
        </svg>`;
    }
    if (id === "felt_hat") {
      return `
        <svg viewBox="0 0 240 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="戴灰氈帽的自畫像">
          <rect width="240" height="300" fill="#2f4d78" />
          <g stroke="#5b84b8" stroke-width="4" stroke-dasharray="10 6" stroke-linecap="round" opacity="0.7">
            <path d="M20 40 Q120 15 220 45" fill="none" />
            <path d="M15 90 Q120 60 225 95" fill="none" />
            <path d="M20 150 Q120 120 220 155" fill="none" />
            <path d="M25 215 Q120 190 215 220" fill="none" />
          </g>
          <path d="M52 300 Q65 208 120 202 Q175 208 188 300 Z" fill="#3a4a63" />
          <ellipse cx="120" cy="144" rx="42" ry="50" fill="#ecc49d" />
          <!-- 橘紅鬍鬚 -->
          <path d="M84 156 Q120 212 156 156 Q142 188 120 192 Q98 188 84 156 Z" fill="#c76428" />
          <!-- 灰氈帽 -->
          <ellipse cx="120" cy="100" rx="68" ry="18" fill="#8b949e" />
          <path d="M74 96 Q80 48 120 48 Q160 48 166 96 Z" fill="#737d87" />
          <path d="M75 88 Q120 98 165 88" stroke="#3c454f" stroke-width="6" fill="none" />
          <circle cx="104" cy="134" r="4.5" fill="#23374d" />
          <circle cx="136" cy="134" r="4.5" fill="#23374d" />
          <path d="M112 158 Q120 162 128 158" stroke="#994225" stroke-width="3" fill="none" />
        </svg>`;
    }
    // bust_woman (畢卡索立體派變形)
    return `
      <svg viewBox="0 0 240 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="一個女人的半身像">
        <rect width="240" height="300" fill="#e5d7b8" />
        <polygon points="0,0 130,0 90,300 0,300" fill="#3b7a75" />
        <polygon points="130,0 240,0 240,180 110,140" fill="#d98943" />
        <!-- 幾何身體 -->
        <polygon points="48,300 92,188 148,195 196,300" fill="#2c3e68" />
        <polygon points="92,188 120,248 148,195" fill="#e95f5c" />
        <!-- 幾何分裂臉孔 -->
        <polygon points="78,76 124,62 126,184 72,168" fill="#f3c669" stroke="#1e1b18" stroke-width="3" />
        <polygon points="124,62 172,88 164,174 126,184" fill="#e87a90" stroke="#1e1b18" stroke-width="3" />
        <!-- 錯位大眼睛與三角鼻 -->
        <ellipse cx="98" cy="112" rx="14" ry="9" fill="#fff" stroke="#1e1b18" stroke-width="3" />
        <circle cx="100" cy="112" r="4.5" fill="#1e1b18" />
        <ellipse cx="146" cy="126" rx="10" ry="14" fill="#fff" stroke="#1e1b18" stroke-width="3" />
        <circle cx="145" cy="128" r="4.5" fill="#1e1b18" />
        <polygon points="122,98 106,144 134,142" fill="#4aa39a" stroke="#1e1b18" stroke-width="2.5" />
        <polygon points="96,158 144,154 122,172" fill="#c93636" stroke="#1e1b18" stroke-width="2.5" />
        <!-- 幾何藍帽子 -->
        <polygon points="62,82 124,34 186,78 134,92" fill="#24477a" stroke="#1e1b18" stroke-width="3" />
      </svg>`;
  }

  // ================= 自由裝扮小人分層 SVG 繪製引擎 =================
  function renderCharacterSVG(char) {
    const skin = findOption(SKIN_TONES, char.skin);
    const hairColor = findOption(HAIR_COLORS, char.hairColor);
    const bgObj = findOption(BACKGROUNDS, char.bg);

    const bgLayer = renderBackgroundLayer(bgObj);
    const backHairLayer = renderBackHair(char.hairStyle, hairColor.fill);
    const bodyOutfitLayer = renderOutfitLayer(char.outfit, skin);
    const necklaceLayer = renderNecklaceLayer(char.necklace);
    const faceLayer = renderFaceLayer(char.expression, skin);
    const frontHairLayer = renderFrontHair(char.hairStyle, hairColor.fill, hairColor.highlight);
    const facewearLayer = renderFacewearLayer(char.facewear);
    const headwearLayer = renderHeadwearLayer(char.headwear);
    const handpropLayer = renderHandpropLayer(char.handprop, skin);
    const tablepropLayer = renderTablepropLayer(char.tableprop);

    return `
      <svg viewBox="0 0 240 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="我的自由裝扮小人">
        ${bgLayer}
        ${backHairLayer}
        ${bodyOutfitLayer}
        ${necklaceLayer}
        ${faceLayer}
        ${frontHairLayer}
        ${headwearLayer}
        ${facewearLayer}
        ${handpropLayer}
        ${tablepropLayer}
      </svg>
    `;
  }

  function renderBackgroundLayer(bgObj) {
    let extra = "";
    if (bgObj.id === "sunlit_room") {
      extra = `
        <rect x="10" y="18" width="46" height="114" fill="#d3e6f2" stroke="#9b7b56" stroke-width="3.5" rx="3" />
        <line x1="33" y1="18" x2="33" y2="132" stroke="#9b7b56" stroke-width="2.5" />
        <line x1="10" y1="75" x2="56" y2="75" stroke="#9b7b56" stroke-width="2.5" />
      `;
    } else if (bgObj.id === "lavender_night") {
      extra = `
        <circle cx="34" cy="40" r="2.2" fill="#fff3b0" />
        <circle cx="205" cy="52" r="2.6" fill="#fff3b0" />
        <circle cx="190" cy="28" r="1.8" fill="#ffffff" />
        <circle cx="48" cy="76" r="1.8" fill="#ffffff" />
      `;
    }
    return `
      <rect width="240" height="300" fill="${bgObj.bg}" />
      <circle cx="120" cy="135" r="95" fill="${bgObj.accent}" opacity="0.45" />
      ${extra}
    `;
  }

  function renderBackHair(style, color) {
    if (style === "wavy") {
      return `
        <path d="M62 120 Q52 175 66 226 Q84 235 92 214 L148 214 Q156 235 174 226 Q188 175 178 120 Q174 62 120 62 Q66 62 62 120 Z" fill="${color}" />
      `;
    }
    if (style === "bob") {
      return `
        <path d="M66 122 Q64 176 82 184 L158 184 Q176 176 174 122 Q170 62 120 62 Q70 62 66 122 Z" fill="${color}" />
      `;
    }
    if (style === "ponytail") {
      return `
        <path d="M150 96 Q192 102 188 164 Q178 174 166 158 Q168 122 146 112 Z" fill="${color}" />
        <circle cx="154" cy="100" r="6" fill="#e66b7a" />
        <path d="M72 118 Q72 64 120 64 Q168 64 168 118 Z" fill="${color}" />
      `;
    }
    if (style === "buns") {
      return `
        <circle cx="72" cy="76" r="20" fill="${color}" />
        <circle cx="168" cy="76" r="20" fill="${color}" />
        <path d="M72 118 Q72 64 120 64 Q168 64 168 118 Z" fill="${color}" />
      `;
    }
    return `<path d="M74 118 Q74 64 120 64 Q166 64 166 118 Z" fill="${color}" />`;
  }

  function renderOutfitLayer(outfit, skin) {
    const neck = `<rect x="106" y="158" width="28" height="36" rx="10" fill="${skin.shade}" />`;
    if (outfit === "yellow_coat") {
      return `
        ${neck}
        <path d="M46 300 Q54 196 120 190 Q186 196 194 300 Z" fill="#c28b2c" />
        <path d="M98 192 L120 228 L142 192 Z" fill="#fbf9f3" />
        <path d="M84 196 L104 234 L120 228" fill="none" stroke="#8f6114" stroke-width="3" />
      `;
    }
    if (outfit === "renaissance_gown") {
      return `
        ${neck}
        <path d="M44 300 Q54 194 120 190 Q186 194 196 300 Z" fill="#8f2738" />
        <path d="M92 190 Q120 224 148 190 L138 232 Q120 242 102 232 Z" fill="#f5e6cc" />
        <path d="M74 226 L92 222 M148 222 L166 226" stroke="#e4b857" stroke-width="5" stroke-linecap="round" />
      `;
    }
    if (outfit === "maid_apron") {
      return `
        ${neck}
        <path d="M48 300 Q56 196 120 190 Q184 196 192 300 Z" fill="#e2b33b" />
        <path d="M74 214 Q120 202 166 214 L176 300 L64 300 Z" fill="#2c5ba0" />
        <path d="M96 190 L120 214 L144 190" fill="none" stroke="#fff7df" stroke-width="5" stroke-linecap="round" />
      `;
    }
    if (outfit === "striped_shirt") {
      return `
        ${neck}
        <path d="M50 300 Q58 196 120 190 Q182 196 190 300 Z" fill="#f8fafc" />
        <g stroke="#2c5ba0" stroke-width="7">
          <line x1="72" y1="214" x2="168" y2="214" />
          <line x1="62" y1="238" x2="178" y2="238" />
          <line x1="56" y1="262" x2="184" y2="262" />
          <line x1="52" y1="286" x2="188" y2="286" />
        </g>
        <path d="M50 300 Q58 196 120 190 Q182 196 190 300 Z" fill="none" stroke="#d5dde8" stroke-width="2" />
      `;
    }
    if (outfit === "detective_coat") {
      return `
        ${neck}
        <path d="M46 300 Q54 196 120 190 Q186 196 194 300 Z" fill="#b89362" />
        <polygon points="94,192 120,234 146,192" fill="#f7f5f0" />
        <polygon points="82,196 108,236 96,246 74,218" fill="#9a7545" />
        <polygon points="158,196 132,236 144,246 166,218" fill="#9a7545" />
        <circle cx="120" cy="256" r="4" fill="#5c4223" />
        <circle cx="120" cy="278" r="4" fill="#5c4223" />
      `;
    }
    // casual_tee
    return `
      ${neck}
      <path d="M52 300 Q60 196 120 190 Q180 196 188 300 Z" fill="#ffffff" stroke="#d8cfc0" stroke-width="2" />
      <path d="M98 190 Q120 208 142 190" fill="none" stroke="#5378b2" stroke-width="5" stroke-linecap="round" />
    `;
  }

  function renderNecklaceLayer(necklace) {
    if (necklace === "black_beads") {
      return `
        <path d="M94 192 Q120 220 146 192" fill="none" stroke="#1e1b22" stroke-width="5.5" stroke-dasharray="1 8" stroke-linecap="round" />
        <path d="M98 202 Q120 232 142 202" fill="none" stroke="#1e1b22" stroke-width="4.5" stroke-dasharray="1 7" stroke-linecap="round" />
      `;
    }
    if (necklace === "pearl_strand") {
      return `
        <path d="M96 192 Q120 218 144 192" fill="none" stroke="#fffef9" stroke-width="6" stroke-dasharray="1 7.5" stroke-linecap="round" />
      `;
    }
    if (necklace === "gold_medal") {
      return `
        <path d="M98 188 L120 232 L142 188" fill="none" stroke="#c9384a" stroke-width="6" stroke-linejoin="round" />
        <circle cx="120" cy="236" r="12" fill="#f3c142" stroke="#b98314" stroke-width="2.5" />
        <text x="120" y="240" text-anchor="middle" font-size="11" font-weight="900" fill="#7c5200">1</text>
      `;
    }
    if (necklace === "red_scarf") {
      return `
        <polygon points="94,188 146,188 120,224" fill="#d94242" />
        <circle cx="120" cy="200" r="5" fill="#f5c542" />
      `;
    }
    return "";
  }

  function renderFaceLayer(expr, skin) {
    let eyes = `
      <ellipse cx="101" cy="126" rx="5.5" ry="6.5" fill="#231c1a" />
      <ellipse cx="139" cy="126" rx="5.5" ry="6.5" fill="#231c1a" />
      <circle cx="103" cy="124" r="2" fill="#ffffff" />
      <circle cx="141" cy="124" r="2" fill="#ffffff" />
    `;
    let brows = `
      <path d="M93 114 Q101 110 109 114" stroke="#3b2b24" stroke-width="2.5" fill="none" stroke-linecap="round" />
      <path d="M131 114 Q139 110 147 114" stroke="#3b2b24" stroke-width="2.5" fill="none" stroke-linecap="round" />
    `;
    let mouth = `<path d="M109 148 Q120 156 131 148" stroke="#c05c58" stroke-width="3" fill="none" stroke-linecap="round" />`;
    let blush = `
      <ellipse cx="90" cy="139" rx="7" ry="4" fill="#f28b8c" opacity="0.45" />
      <ellipse cx="150" cy="139" rx="7" ry="4" fill="#f28b8c" opacity="0.45" />
    `;

    if (expr === "wink") {
      eyes = `
        <ellipse cx="101" cy="126" rx="5.5" ry="6.5" fill="#231c1a" />
        <circle cx="103" cy="124" r="2" fill="#ffffff" />
        <path d="M132 126 Q139 120 146 126" stroke="#231c1a" stroke-width="3.2" fill="none" stroke-linecap="round" />
      `;
    } else if (expr === "calm") {
      mouth = `<path d="M111 149 Q120 153 129 149" stroke="#b95d57" stroke-width="2.8" fill="none" stroke-linecap="round" />`;
    } else if (expr === "surprised") {
      eyes = `
        <circle cx="101" cy="125" r="6.5" fill="#231c1a" />
        <circle cx="139" cy="125" r="6.5" fill="#231c1a" />
        <circle cx="103" cy="123" r="2.3" fill="#ffffff" />
        <circle cx="141" cy="123" r="2.3" fill="#ffffff" />
      `;
      brows = `
        <path d="M93 111 Q101 105 109 111" stroke="#3b2b24" stroke-width="2.5" fill="none" stroke-linecap="round" />
        <path d="M131 111 Q139 105 147 111" stroke="#3b2b24" stroke-width="2.5" fill="none" stroke-linecap="round" />
      `;
      mouth = `<ellipse cx="120" cy="150" rx="6" ry="7.5" fill="#b95452" />`;
    } else if (expr === "cool") {
      brows = `
        <path d="M92 115 L109 113" stroke="#3b2b24" stroke-width="3" fill="none" stroke-linecap="round" />
        <path d="M131 113 L148 115" stroke="#3b2b24" stroke-width="3" fill="none" stroke-linecap="round" />
      `;
      mouth = `<path d="M111 150 Q123 153 132 146" stroke="#b45652" stroke-width="2.8" fill="none" stroke-linecap="round" />`;
    } else if (expr === "shy") {
      blush = `
        <ellipse cx="89" cy="138" rx="9" ry="5" fill="#ee6c75" opacity="0.65" />
        <ellipse cx="151" cy="138" rx="9" ry="5" fill="#ee6c75" opacity="0.65" />
      `;
      mouth = `<path d="M113 150 Q120 154 127 150" stroke="#c05c58" stroke-width="2.6" fill="none" stroke-linecap="round" />`;
    }

    return `
      <!-- 耳朵 -->
      <circle cx="76" cy="128" r="10" fill="${skin.shade}" />
      <circle cx="164" cy="128" r="10" fill="${skin.shade}" />
      <!-- 臉龐 -->
      <ellipse cx="120" cy="124" rx="44" ry="48" fill="${skin.fill}" />
      ${blush}
      ${brows}
      ${eyes}
      <path d="M118 134 Q120 138 122 134" stroke="${skin.shade}" stroke-width="2.4" fill="none" stroke-linecap="round" />
      ${mouth}
    `;
  }

  function renderFrontHair(style, color, highlight) {
    if (style === "short" || style === "sidepart") {
      return `
        <path d="M75 110 Q78 68 122 68 Q162 70 165 110 Q145 86 122 92 Q96 86 75 110 Z" fill="${color}" />
        <path d="M92 84 Q120 75 148 84" stroke="${highlight}" stroke-width="3" fill="none" opacity="0.6" stroke-linecap="round" />
      `;
    }
    return `
      <path d="M75 112 Q78 66 120 66 Q162 66 165 112 Q146 94 132 100 Q120 92 108 100 Q92 94 75 112 Z" fill="${color}" />
      <path d="M92 82 Q120 74 148 82" stroke="${highlight}" stroke-width="3" fill="none" opacity="0.55" stroke-linecap="round" />
    `;
  }

  function renderFacewearLayer(facewear) {
    if (facewear === "pearl_ball") {
      return `
        <circle cx="73" cy="141" r="9.5" fill="#fffefb" stroke="#d5cec2" stroke-width="1.5" />
        <circle cx="70" cy="138" r="3" fill="#ffffff" />
        <circle cx="167" cy="141" r="9.5" fill="#fffefb" stroke="#d5cec2" stroke-width="1.5" />
        <circle cx="164" cy="138" r="3" fill="#ffffff" />
      `;
    }
    if (facewear === "sunglasses") {
      return `
        <rect x="82" y="116" width="32" height="20" rx="6" fill="#1e222b" stroke="#111" stroke-width="2" />
        <rect x="126" y="116" width="32" height="20" rx="6" fill="#1e222b" stroke="#111" stroke-width="2" />
        <line x1="114" y1="123" x2="126" y2="123" stroke="#111" stroke-width="3" />
        <line x1="87" y1="121" x2="96" y2="121" stroke="#ffffff" stroke-width="2" opacity="0.5" stroke-linecap="round" />
        <line x1="131" y1="121" x2="140" y2="121" stroke="#ffffff" stroke-width="2" opacity="0.5" stroke-linecap="round" />
      `;
    }
    if (facewear === "round_glasses") {
      return `
        <circle cx="100" cy="126" r="14" fill="rgba(255,255,255,0.18)" stroke="#4c3d32" stroke-width="2.8" />
        <circle cx="140" cy="126" r="14" fill="rgba(255,255,255,0.18)" stroke="#4c3d32" stroke-width="2.8" />
        <line x1="114" y1="126" x2="126" y2="126" stroke="#4c3d32" stroke-width="2.8" />
      `;
    }
    if (facewear === "star_patch") {
      return `
        <polygon points="150,131 152,136 157,136 153,139 155,144 150,141 145,144 147,139 143,136 148,136" fill="#f7c948" stroke="#d49312" stroke-width="1" />
      `;
    }
    return "";
  }

  function renderHeadwearLayer(headwear) {
    if (headwear === "turban_pearl") {
      return `
        <path d="M160 92 Q188 118 182 184 L164 178 Q166 132 154 106 Z" fill="#e5b93b" />
        <path d="M72 104 Q72 50 120 50 Q168 50 168 104 Q146 88 120 88 Q94 88 72 104 Z" fill="#2c63a8" />
        <path d="M84 78 Q120 62 156 78" stroke="#5790d6" stroke-width="5" fill="none" stroke-linecap="round" />
      `;
    }
    if (headwear === "black_band") {
      return `
        <path d="M77 96 Q120 82 163 96" stroke="#18161a" stroke-width="4.5" fill="none" stroke-linecap="round" />
      `;
    }
    if (headwear === "maid_cap") {
      return `
        <path d="M76 96 Q80 56 120 56 Q160 56 164 96 Q142 84 120 84 Q98 84 76 96 Z" fill="#fcfaf4" stroke="#d7d0c2" stroke-width="2" />
        <path d="M74 92 L66 118 L80 116 Z" fill="#fcfaf4" stroke="#d7d0c2" stroke-width="1.5" />
        <path d="M166 92 L174 118 L160 116 Z" fill="#fcfaf4" stroke="#d7d0c2" stroke-width="1.5" />
      `;
    }
    if (headwear === "beret") {
      return `
        <path d="M72 90 Q66 56 120 54 Q174 56 168 90 Q140 82 100 84 Z" fill="#b33949" />
        <line x1="120" y1="54" x2="124" y2="44" stroke="#7a1e2a" stroke-width="4" stroke-linecap="round" />
      `;
    }
    if (headwear === "red_cap") {
      return `
        <path d="M74 92 Q78 52 120 52 Q162 52 166 92 Z" fill="#d9423a" />
        <path d="M72 90 Q120 80 182 94 Q152 100 72 90 Z" fill="#b52d26" />
      `;
    }
    if (headwear === "gray_hat") {
      return `
        <ellipse cx="120" cy="84" rx="64" ry="13" fill="#8d96a0" />
        <path d="M84 82 Q88 44 120 44 Q152 44 156 82 Z" fill="#737d87" />
        <path d="M85 75 Q120 82 155 75" stroke="#363e47" stroke-width="5" fill="none" />
      `;
    }
    if (headwear === "gold_crown") {
      return `
        <polygon points="88,78 94,48 110,64 120,42 130,64 146,48 152,78" fill="#f7c844" stroke="#c28b11" stroke-width="2" stroke-linejoin="round" />
        <circle cx="120" cy="66" r="3.5" fill="#d6336c" />
      `;
    }
    return "";
  }

  function renderHandpropLayer(handprop, skin) {
    if (handprop === "white_cat") {
      return `
        <ellipse cx="124" cy="248" rx="34" ry="22" fill="#fcfbf7" stroke="#d5cfc2" stroke-width="2" />
        <circle cx="100" cy="228" r="15" fill="#fcfbf7" stroke="#d5cfc2" stroke-width="2" />
        <polygon points="88,218 92,204 100,215" fill="#fcfbf7" stroke="#d5cfc2" stroke-width="1.5" />
        <polygon points="102,215 110,204 113,218" fill="#fcfbf7" stroke="#d5cfc2" stroke-width="1.5" />
        <circle cx="95" cy="227" r="2.2" fill="#222" />
        <circle cx="105" cy="227" r="2.2" fill="#222" />
        <polygon points="98,231 102,231 100,234" fill="#f0899a" />
        <circle cx="88" cy="250" r="8" fill="${skin.fill}" />
        <circle cx="152" cy="250" r="8" fill="${skin.fill}" />
      `;
    }
    if (handprop === "milk_pitcher") {
      return `
        <path d="M74 214 Q96 208 102 228 L88 242 Q70 234 74 214 Z" fill="#9c552b" stroke="#6b3719" stroke-width="2" />
        <path d="M98 228 Q112 252 118 282" stroke="#ffffff" stroke-width="6.5" stroke-linecap="round" fill="none" />
        <ellipse cx="120" cy="284" rx="22" ry="9" fill="#b47542" stroke="#784822" stroke-width="2" />
        <ellipse cx="120" cy="282" rx="16" ry="5" fill="#fffdf8" />
        <circle cx="72" cy="226" r="8" fill="${skin.fill}" />
      `;
    }
    if (handprop === "palette_brush") {
      return `
        <ellipse cx="86" cy="248" rx="26" ry="18" fill="#deb887" stroke="#8f6332" stroke-width="2" />
        <circle cx="75" cy="242" r="4" fill="#e54b4b" />
        <circle cx="88" cy="238" r="4" fill="#f7c948" />
        <circle cx="98" cy="246" r="4" fill="#3a7ca5" />
        <circle cx="84" cy="256" r="4" fill="#4f9d69" />
        <line x1="146" y1="264" x2="174" y2="214" stroke="#6d4726" stroke-width="4" stroke-linecap="round" />
        <polygon points="174,214 180,204 171,208" fill="#d97724" />
        <circle cx="152" cy="254" r="8" fill="${skin.fill}" />
      `;
    }
    if (handprop === "violin") {
      return `
        <g transform="rotate(-18 130 245)">
          <ellipse cx="128" cy="254" rx="18" ry="22" fill="#a85524" stroke="#662e0e" stroke-width="2" />
          <ellipse cx="128" cy="232" rx="13" ry="14" fill="#a85524" stroke="#662e0e" stroke-width="2" />
          <rect x="125" y="190" width="6" height="36" fill="#4a230b" />
          <line x1="128" y1="194" x2="128" y2="266" stroke="#f2dec4" stroke-width="1.5" />
        </g>
        <circle cx="144" cy="252" r="8" fill="${skin.fill}" />
      `;
    }
    if (handprop === "clay_jug") {
      return `
        <ellipse cx="120" cy="258" rx="22" ry="26" fill="#b46a3b" stroke="#7c421d" stroke-width="2" />
        <rect x="108" y="226" width="24" height="10" rx="4" fill="#9c552b" />
        <circle cx="94" cy="254" r="8" fill="${skin.fill}" />
        <circle cx="146" cy="254" r="8" fill="${skin.fill}" />
      `;
    }
    return "";
  }

  function renderTablepropLayer(tableprop) {
    if (tableprop === "none") return "";
    let item = "";
    if (tableprop === "bread_basket") {
      item = `
        <ellipse cx="192" cy="276" rx="34" ry="14" fill="#c78a47" stroke="#855622" stroke-width="2" />
        <ellipse cx="182" cy="268" rx="14" ry="8" fill="#e5b870" />
        <ellipse cx="202" cy="270" rx="14" ry="8" fill="#d9a152" />
      `;
    } else if (tableprop === "sunflowers") {
      item = `
        <rect x="184" y="256" width="24" height="28" rx="6" fill="#467399" />
        <line x1="196" y1="256" x2="196" y2="226" stroke="#477a42" stroke-width="3.5" />
        <circle cx="196" cy="222" r="14" fill="#f4c430" />
        <circle cx="196" cy="222" r="6" fill="#6b3e19" />
      `;
    } else if (tableprop === "apple_bowl") {
      item = `
        <path d="M168 274 Q194 292 220 274 Z" fill="#e8e2d5" stroke="#b9b09f" stroke-width="2" />
        <circle cx="184" cy="268" r="9" fill="#d9423a" />
        <circle cx="202" cy="267" r="9" fill="#e65c4f" />
        <circle cx="193" cy="260" r="8" fill="#77a84f" />
      `;
    } else if (tableprop === "laptop") {
      item = `
        <rect x="166" y="246" width="54" height="34" rx="4" fill="#4a5568" stroke="#2d3748" stroke-width="2" />
        <rect x="171" y="251" width="44" height="23" rx="2" fill="#90cdf4" />
        <polygon points="158,282 228,282 234,290 152,290" fill="#cbd5e0" />
      `;
    }
    return `
      <rect x="0" y="276" width="240" height="24" fill="#6b5038" opacity="0.88" />
      ${item}
    `;
  }

  // ================= PNG 匯出工具 =================
  function downloadSvgAsPng(svgString, filename) {
    const blob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 480;
      canvas.height = 600;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, 480, 600);
      URL.revokeObjectURL(url);
      const a = document.createElement("a");
      a.download = filename;
      a.href = canvas.toDataURL("image/png");
      a.click();
    };
    img.src = url;
  }

  // ================= 自由衣櫥分頁渲染 =================
  const TABS = [
    { id: "look", label: "😊 臉型髮型" },
    { id: "headwear", label: "👒 頭飾" },
    { id: "facewear", label: "👓 耳飾／臉飾" },
    { id: "outfit", label: "👗 服裝" },
    { id: "necklace", label: "📿 項飾" },
    { id: "props", label: "🎨 手持與桌面" },
    { id: "scene", label: "🖼️ 背景與畫框" }
  ];

  function renderWardrobeTabs() {
    el.wardrobeTabs.replaceChildren();
    TABS.forEach((tab) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `wardrobe-tab${state.activeTab === tab.id ? " is-active" : ""}`;
      btn.textContent = tab.label;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(state.activeTab === tab.id));
      btn.addEventListener("click", () => {
        playSound("pop");
        state.activeTab = tab.id;
        renderWardrobeTabs();
        renderWardrobeBody();
      });
      el.wardrobeTabs.appendChild(btn);
    });
  }

  function createSectionLabel(text) {
    const p = document.createElement("p");
    p.className = "wardrobe-section-label";
    p.textContent = text;
    return p;
  }

  function createSwatchRow(list, selectedId, onSelect) {
    const row = document.createElement("div");
    row.className = "swatch-row";
    list.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `swatch-btn${selectedId === item.id ? " is-selected" : ""}`;
      btn.style.backgroundColor = item.fill || item.bg;
      btn.title = item.name;
      btn.setAttribute("aria-label", item.name);
      btn.addEventListener("click", () => {
        playSound("pop");
        onSelect(item.id);
      });
      row.appendChild(btn);
    });
    return row;
  }

  function createItemCardsGrid(items, selectedId, onSelect, compact = false) {
    const grid = document.createElement("div");
    grid.className = `items-grid${compact ? " items-grid--compact" : ""}`;
    items.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `item-card${selectedId === item.id ? " is-selected" : ""}`;

      const thumb = document.createElement("span");
      thumb.className = "item-thumb";
      thumb.textContent = item.icon;

      const info = document.createElement("span");
      info.className = "item-info";
      const name = document.createElement("span");
      name.className = "item-name";
      name.textContent = item.name;
      info.appendChild(name);

      if (item.hint) {
        const hint = document.createElement("span");
        hint.className = "item-hint";
        hint.textContent = item.hint;
        info.appendChild(hint);
      }

      btn.append(thumb, info);
      btn.addEventListener("click", () => {
        playSound("pop");
        onSelect(item.id);
      });
      grid.appendChild(btn);
    });
    return grid;
  }

  function renderWardrobeBody() {
    el.wardrobeBody.replaceChildren();
    const char = state.character;
    const refresh = () => {
      updateCharacterPreview();
      renderWardrobeBody();
    };

    if (state.activeTab === "look") {
      el.wardrobeBody.appendChild(createSectionLabel("1. 選擇小人膚色"));
      el.wardrobeBody.appendChild(createSwatchRow(SKIN_TONES, char.skin, (id) => {
        char.skin = id;
        refresh();
      }));

      el.wardrobeBody.appendChild(createSectionLabel("2. 選擇髮色"));
      el.wardrobeBody.appendChild(createSwatchRow(HAIR_COLORS, char.hairColor, (id) => {
        char.hairColor = id;
        refresh();
      }));

      el.wardrobeBody.appendChild(createSectionLabel("3. 選擇髮型"));
      el.wardrobeBody.appendChild(createItemCardsGrid(HAIR_STYLES, char.hairStyle, (id) => {
        char.hairStyle = id;
        refresh();
      }, true));

      el.wardrobeBody.appendChild(createSectionLabel("4. 選擇表情"));
      el.wardrobeBody.appendChild(createItemCardsGrid(EXPRESSIONS, char.expression, (id) => {
        char.expression = id;
        refresh();
      }, true));
      return;
    }

    if (state.activeTab === "props") {
      el.wardrobeBody.appendChild(createSectionLabel("懷抱／手持道具"));
      el.wardrobeBody.appendChild(createItemCardsGrid(WARDROBE_ITEMS.handprop, char.handprop, (id) => {
        char.handprop = id;
        refresh();
      }));

      el.wardrobeBody.appendChild(createSectionLabel("桌面靜物擺設"));
      el.wardrobeBody.appendChild(createItemCardsGrid(WARDROBE_ITEMS.tableprop, char.tableprop, (id) => {
        char.tableprop = id;
        refresh();
      }));
      return;
    }

    if (state.activeTab === "scene") {
      el.wardrobeBody.appendChild(createSectionLabel("背景牆面色調"));
      el.wardrobeBody.appendChild(createSwatchRow(BACKGROUNDS, char.bg, (id) => {
        char.bg = id;
        refresh();
      }));

      el.wardrobeBody.appendChild(createSectionLabel("畫框樣式"));
      const frameItems = FRAMES.map((f) => ({ id: f.id, name: f.name, icon: "🖼️" }));
      el.wardrobeBody.appendChild(createItemCardsGrid(frameItems, char.frame, (id) => {
        char.frame = id;
        refresh();
      }));
      return;
    }

    const list = WARDROBE_ITEMS[state.activeTab];
    el.wardrobeBody.appendChild(createSectionLabel("點擊即可即時穿戴或更換"));
    el.wardrobeBody.appendChild(createItemCardsGrid(list, char[state.activeTab], (id) => {
      char[state.activeTab] = id;
      refresh();
    }));
  }

  function updateCharacterPreview() {
    el.characterStage.innerHTML = renderCharacterSVG(state.character);
    el.characterFrameWrap.setAttribute("data-frame", state.character.frame);
    renderEquippedTags();
  }

  function renderEquippedTags() {
    el.equippedTags.replaceChildren();
    const char = state.character;

    const entries = [
      { key: "headwear", label: findOption(WARDROBE_ITEMS.headwear, char.headwear).name },
      { key: "facewear", label: findOption(WARDROBE_ITEMS.facewear, char.facewear).name },
      { key: "outfit", label: findOption(WARDROBE_ITEMS.outfit, char.outfit).name },
      { key: "necklace", label: findOption(WARDROBE_ITEMS.necklace, char.necklace).name },
      { key: "handprop", label: findOption(WARDROBE_ITEMS.handprop, char.handprop).name },
      { key: "tableprop", label: findOption(WARDROBE_ITEMS.tableprop, char.tableprop).name }
    ];

    let hasAny = false;
    entries.forEach((e) => {
      if (char[e.key] === "none") return;
      hasAny = true;
      const tag = document.createElement("span");
      tag.className = "eq-tag";
      tag.textContent = e.label;
      el.equippedTags.appendChild(tag);
    });

    if (!hasAny) {
      const empty = document.createElement("span");
      empty.className = "eq-tag";
      empty.textContent = "目前為自由基礎造型（可點右側衣櫥加道具）";
      el.equippedTags.appendChild(empty);
    }
  }

  // ================= 關卡流程 =================
  function loadStage(index) {
    state.stageIndex = index;
    const stage = STAGES[index];
    state.character.bg = stage.recommendedBg;
    state.activeTab = "headwear";

    updateHUD(`第 ${index + 1}/4 關`);
    el.stagePaintingTitle.textContent = stage.title;
    el.stagePaintingMeta.textContent = stage.meta;
    el.stageCounter.textContent = `畫作 ${index + 1} / 3`;
    el.referenceArt.innerHTML = renderReferencePaintingSVG(stage.id);
    el.missionHintText.textContent = stage.missionHint;

    el.stepDressup.classList.remove("hidden");
    el.stepQuiz.classList.add("hidden");
    el.quizFeedback.classList.add("hidden");
    el.quizNextWrap.classList.add("hidden");

    renderWardrobeTabs();
    renderWardrobeBody();
    updateCharacterPreview();
    showScreen("stage");
  }

  function evaluateDressup() {
    const stage = STAGES[state.stageIndex];
    const char = state.character;
    const matchedLabels = [];
    stage.matchesCheck.forEach((rule) => {
      if (char[rule.key] === rule.value) matchedLabels.push(rule.label);
    });

    const matchCount = matchedLabels.length;
    const totalMatches = stage.matchesCheck.length;
    const isCustomized =
      char.headwear !== "none" ||
      char.facewear !== "none" ||
      char.necklace !== "none" ||
      char.handprop !== "none" ||
      char.tableprop !== "none" ||
      char.outfit !== "casual_tee";

    const baseHearts = 120;
    const matchBonus = Math.round((matchCount / totalMatches) * 300);
    const creativityBonus = isCustomized ? 40 : 0;
    const gained = baseHearts + matchBonus + creativityBonus;

    state.hearts += gained;
    updateHUD();

    state.stageSnapshots[state.stageIndex] = {
      title: stage.title,
      svg: renderCharacterSVG(char),
      matchCount,
      totalMatches,
      gained
    };

    // 閃光拍照動畫
    playSound("shutter");
    el.shutterFlash.classList.remove("is-flashing");
    void el.shutterFlash.offsetWidth;
    el.shutterFlash.classList.add("is-flashing");

    // 切換到 STEP 2 閱讀鑑定
    el.stepDressup.classList.add("hidden");
    el.stepQuiz.classList.remove("hidden");

    el.dressupReviewBanner.replaceChildren();
    const bTitle = document.createElement("strong");
    const bText = document.createElement("span");
    if (matchCount === totalMatches) {
      bTitle.textContent = `📸 拍照定格完成！經典元素全命中（${matchCount} / ${totalMatches}）＋${gained} ❤️`;
      bText.textContent = `簡直像從名畫走出來一樣！你成功搭配出：${matchedLabels.join("、")}。`;
    } else if (matchCount > 0) {
      bTitle.textContent = `📸 創意改編完成！經典彩蛋 ${matchCount} / ${totalMatches}（＋${gained} ❤️）`;
      bText.textContent = `很有個人風格！畫作裡包含了「${matchedLabels.join("、")}」，搭配了你自己的巧思。`;
    } else {
      bTitle.textContent = `📸 原創混搭登場！（＋${gained} ❤️）`;
      bText.textContent = "你跳脫原畫框架，幫小人打造了獨一無二的創意造型！接著來挑戰知識鑑定題吧。";
    }
    el.dressupReviewBanner.append(bTitle, bText);

    renderStageQuiz(stage);
  }

  function renderStageQuiz(stage) {
    el.quizQuestion.textContent = stage.question;
    el.quizOptions.replaceChildren();
    el.quizFeedback.classList.add("hidden");
    el.quizFeedback.classList.remove("is-correct", "is-wrong");
    el.quizNextWrap.classList.add("hidden");

    state.currentQuizOptions = shuffleArray(stage.options);
    state.currentQuizOptions.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-option";
      btn.textContent = `${idx + 1}. ${opt.text}`;
      btn.addEventListener("click", () => handleStageQuizAnswer(btn, opt, stage));
      el.quizOptions.appendChild(btn);
    });

    el.btnNextStage.textContent =
      state.stageIndex < STAGES.length - 1
        ? "📸 拍照上傳並下一關 ➔"
        : "🔥 前往最終魔王關 ➔";
  }

  function handleStageQuizAnswer(clickedBtn, opt, stage) {
    const allBtns = Array.from(el.quizOptions.querySelectorAll(".quiz-option"));
    allBtns.forEach((b, i) => {
      b.disabled = true;
      if (state.currentQuizOptions[i].correct) b.classList.add("is-correct");
    });

    el.quizFeedback.classList.remove("hidden", "is-correct", "is-wrong");
    if (opt.correct) {
      playSound("correct");
      state.hearts += 280;
      state.correctCount += 1;
      el.quizFeedback.classList.add("is-correct");
      el.quizFeedbackTitle.textContent = "答對了！（＋280 ❤️）";
      el.quizFeedbackBody.textContent = `正確！${stage.explanation}`;
    } else {
      playSound("wrong");
      clickedBtn.classList.add("is-wrong");
      state.hearts += 60;
      el.quizFeedback.classList.add("is-wrong");
      el.quizFeedbackTitle.textContent = "可惜答錯了！（參與鼓勵 ＋60 ❤️）";
      el.quizFeedbackBody.textContent = `閱讀線索：${stage.explanation}`;
    }

    updateHUD();
    el.quizNextWrap.classList.remove("hidden");
  }

  // ================= 魔王關卡 =================
  function loadBossStage() {
    state.bossPicked = false;
    state.bossQuizDone = false;
    updateHUD("魔王關");

    el.bossPaintingsGrid.replaceChildren();
    el.bossPickFeedback.classList.add("hidden");
    el.bossQuizSection.classList.add("hidden");
    el.bossQuizFeedback.classList.add("hidden");
    el.bossFinishWrap.classList.add("hidden");

    BOSS_DATA.paintings.forEach((p) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "boss-choice";

      const art = document.createElement("div");
      art.className = "boss-choice-art";
      art.innerHTML = renderReferencePaintingSVG(p.id);

      const title = document.createElement("span");
      title.className = "boss-choice-title";
      title.textContent = p.title;

      const sub = document.createElement("span");
      sub.className = "boss-choice-sub";
      sub.textContent = p.sub;

      btn.append(art, title, sub);
      btn.addEventListener("click", () => handleBossPaintingPick(btn, p));
      el.bossPaintingsGrid.appendChild(btn);
    });

    showScreen("boss");
  }

  function handleBossPaintingPick(btn, painting) {
    if (state.bossPicked) return;
    el.bossPickFeedback.classList.remove("hidden", "is-correct", "is-wrong");

    if (painting.correct) {
      playSound("correct");
      state.bossPicked = true;
      state.hearts += 220;
      updateHUD();
      btn.classList.add("is-correct");
      el.bossPaintingsGrid.querySelectorAll(".boss-choice").forEach((b) => {
        b.disabled = true;
      });
      el.bossPickFeedback.classList.add("is-correct");
      el.bossPickFeedback.textContent = "🎯 鑑定正確！《一個女人的半身像》是立體派抽象變形畫作，現實中極難還原（＋220 ❤️）！請繼續回答下方原因題：";
      renderBossQuiz();
    } else {
      playSound("wrong");
      btn.classList.add("is-wrong");
      btn.disabled = true;
      el.bossPickFeedback.classList.add("is-wrong");
      el.bossPickFeedback.textContent = `《${painting.title.replace(/[《》]/g, "")}》雖然也有特色，但還不是最難模仿的一幅喔！再找找看哪一幅造型最抽象變形？`;
    }
  }

  function renderBossQuiz() {
    el.bossQuizSection.classList.remove("hidden");
    el.bossQuizQuestion.textContent = BOSS_DATA.question;
    el.bossQuizOptions.replaceChildren();

    const shuffled = shuffleArray(BOSS_DATA.options);
    shuffled.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-option";
      btn.textContent = `${idx + 1}. ${opt.text}`;
      btn.addEventListener("click", () => handleBossQuizAnswer(btn, opt, shuffled));
      el.bossQuizOptions.appendChild(btn);
    });
  }

  function handleBossQuizAnswer(clickedBtn, opt, shuffled) {
    if (state.bossQuizDone) return;
    state.bossQuizDone = true;

    const allBtns = Array.from(el.bossQuizOptions.querySelectorAll(".quiz-option"));
    allBtns.forEach((b, i) => {
      b.disabled = true;
      if (shuffled[i].correct) b.classList.add("is-correct");
    });

    el.bossQuizFeedback.classList.remove("hidden", "is-correct", "is-wrong");
    if (opt.correct) {
      playSound("correct");
      state.hearts += 350;
      state.correctCount += 1;
      el.bossQuizFeedback.classList.add("is-correct");
      el.bossFeedbackTitle.textContent = "魔王題答對！（＋350 ❤️）";
      el.bossFeedbackBody.textContent = BOSS_DATA.correctExplanation;
    } else {
      playSound("wrong");
      clickedBtn.classList.add("is-wrong");
      el.bossQuizFeedback.classList.add("is-wrong");
      el.bossFeedbackTitle.textContent = "再記住這個重點：";
      el.bossFeedbackBody.textContent = BOSS_DATA.wrongExplanation;
    }

    updateHUD();
    el.bossFinishWrap.classList.remove("hidden");
  }

  // ================= 結算與展覽牆 =================
  function showResultScreen() {
    stopTimer();
    playSound("win");

    const elapsed = TOTAL_SECONDS - state.remainingSeconds;
    let rank = "居家藝術觀察家";
    if (state.correctCount === 4 && state.hearts >= 2300) {
      rank = "羅浮宮級・名畫神還原宗師";
    } else if (state.correctCount >= 3 || state.hearts >= 1800) {
      rank = "社群熱門・創意道具達人";
    } else if (state.correctCount >= 2 || state.hearts >= 1200) {
      rank = "美術館實習・穿搭靈感新星";
    }

    el.resultRank.textContent = rank;
    el.resultHearts.textContent = `❤️ ${state.hearts}`;
    el.resultAccuracy.textContent = `${state.correctCount} / 4`;
    el.resultTime.textContent = formatTime(elapsed);

    el.showcaseGrid.replaceChildren();
    state.stageSnapshots.forEach((snap, idx) => {
      const card = document.createElement("div");
      card.className = "showcase-item";

      const frame = document.createElement("div");
      frame.className = "showcase-frame";
      frame.innerHTML = snap.svg;

      const cap = document.createElement("div");
      cap.className = "showcase-caption";
      cap.textContent = snap.title;

      const sub = document.createElement("div");
      sub.className = "showcase-sub";
      sub.textContent = `經典吻合 ${snap.matchCount}/${snap.totalMatches || 3}・獲 ${snap.gained} ❤️`;

      const dlBtn = document.createElement("button");
      dlBtn.type = "button";
      dlBtn.className = "btn-ghost btn-xs";
      dlBtn.textContent = "💾 下載這張";
      dlBtn.addEventListener("click", () => {
        downloadSvgAsPng(snap.svg, `masterpiece-stage-${idx + 1}.png`);
      });

      card.append(frame, cap, sub, dlBtn);
      el.showcaseGrid.appendChild(card);
    });

    showScreen("result");
  }

  // ================= 隨機搭配與重置 =================
  function randomizeCharacter() {
    playSound("pop");
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)].id;
    state.character = {
      skin: pick(SKIN_TONES),
      hairColor: pick(HAIR_COLORS),
      hairStyle: pick(HAIR_STYLES),
      expression: pick(EXPRESSIONS),
      headwear: pick(WARDROBE_ITEMS.headwear),
      facewear: pick(WARDROBE_ITEMS.facewear),
      outfit: pick(WARDROBE_ITEMS.outfit),
      necklace: pick(WARDROBE_ITEMS.necklace),
      handprop: pick(WARDROBE_ITEMS.handprop),
      tableprop: pick(WARDROBE_ITEMS.tableprop),
      bg: pick(BACKGROUNDS),
      frame: pick(FRAMES)
    };
    renderWardrobeBody();
    updateCharacterPreview();
  }

  function clearPropsOnly() {
    playSound("pop");
    state.character.headwear = "none";
    state.character.facewear = "none";
    state.character.outfit = "casual_tee";
    state.character.necklace = "none";
    state.character.handprop = "none";
    state.character.tableprop = "none";
    renderWardrobeBody();
    updateCharacterPreview();
  }

  function resetToLobby() {
    stopTimer();
    state.stageIndex = 0;
    state.hearts = 0;
    state.correctCount = 0;
    state.remainingSeconds = TOTAL_SECONDS;
    state.stageSnapshots = [];
    state.character = createDefaultCharacter();
    updateHUD("準備中");
    showScreen("lobby");
  }

  function startNewGame() {
    playSound("pop");
    state.stageIndex = 0;
    state.hearts = 0;
    state.correctCount = 0;
    state.remainingSeconds = TOTAL_SECONDS;
    state.stageSnapshots = [];
    state.character = createDefaultCharacter();
    startTimer();
    loadStage(0);
  }

  // ================= 事件綁定與初始化 =================
  function init() {
    // 首頁展示小人（預設戴珍珠耳環小示範）
    const demoChar = {
      ...createDefaultCharacter(),
      hairStyle: "bob",
      expression: "wink",
      headwear: "turban_pearl",
      facewear: "pearl_ball",
      outfit: "yellow_coat",
      bg: "dark_navy"
    };
    el.lobbyPreview.innerHTML = renderCharacterSVG(demoChar);

    el.btnSound.addEventListener("click", () => {
      state.soundEnabled = !state.soundEnabled;
      el.btnSound.textContent = state.soundEnabled ? "🔊" : "🔇";
      if (state.soundEnabled) playSound("pop");
    });

    el.btnHome.addEventListener("click", resetToLobby);
    el.btnStart.addEventListener("click", startNewGame);
    el.btnReplay.addEventListener("click", resetToLobby);

    el.btnRandomOutfit.addEventListener("click", randomizeCharacter);
    el.btnClearProps.addEventListener("click", clearPropsOnly);
    el.btnSubmitDressup.addEventListener("click", evaluateDressup);

    el.btnDownloadArt.addEventListener("click", () => {
      playSound("pop");
      downloadSvgAsPng(renderCharacterSVG(state.character), `my-masterpiece-${state.stageIndex + 1}.png`);
    });

    el.btnNextStage.addEventListener("click", () => {
      playSound("pop");
      if (state.stageIndex < STAGES.length - 1) {
        loadStage(state.stageIndex + 1);
      } else {
        loadBossStage();
      }
    });

    el.btnFinishGame.addEventListener("click", showResultScreen);

    updateHUD("準備中");
  }

  init();
})();
