(function () {
  'use strict';

  var TYPES = [
    { name: '安心依恋型', tag: '不慌不忙，爱得稳稳的',
      line: '你相信喜欢是细水长流，不查岗、不试探。跟你在一起的人，会觉得安心又自由。',
      word: '稳稳的幸福', charge: '信任和陪伴' },
    { name: '粘人焦虑型', tag: '越喜欢，越怕失去',
      line: '你不是作，是太在乎。消息回慢一点你就胡思乱想，其实你只是需要一句确定的话。',
      word: '需要回应', charge: '事事有回音' },
    { name: '独立回避型', tag: '爱你，但请给我空间',
      line: '你不是不爱，是需要呼吸。靠太近你会想逃，拉开一点距离，你反而更想念。',
      word: '边界感', charge: '独处回血的空间' },
    { name: '又爱又怕型', tag: '想靠近，又怕受伤',
      line: '你心里住着两个人：一个想扑进他怀里，一个提醒你别太认真。你要的其实很简单，被坚定地选择。',
      word: '口是心非', charge: '被坚定地选择' }
  ];

  var QUESTIONS = [
    { q: '他两小时没回消息，你会？', opts: [
      { t: '该干嘛干嘛，忙完他会回', s: 0 },
      { t: '反复看手机，脑补他是不是生气了', s: 1 },
      { t: '正好，我也懒得聊', s: 2 },
      { t: '想发消息问，又怕显得太粘人', s: 3 } ] },
    { q: '吵架之后，你更想？', opts: [
      { t: '把话说开，抱一抱就好', s: 0 },
      { t: '立刻和好，受不了冷战', s: 1 },
      { t: '一个人静静，谁也别理我', s: 2 },
      { t: '想和好，又拉不下脸', s: 3 } ] },
    { q: '他说想一个人待会儿，你的第一反应？', opts: [
      { t: '理解，给他空间', s: 0 },
      { t: '是不是我做错什么了', s: 1 },
      { t: '太好了，我也需要独处', s: 2 },
      { t: '嘴上说好，心里有点慌', s: 3 } ] },
    { q: '你最希望在恋爱里得到什么？', opts: [
      { t: '稳稳的陪伴和信任', s: 0 },
      { t: '随时报备，事事有回应', s: 1 },
      { t: '彼此独立，互不打扰', s: 2 },
      { t: '被坚定选择，但别靠太近', s: 3 } ] },
    { q: '他突然对你特别好，你会？', opts: [
      { t: '开心接受，也对他好', s: 0 },
      { t: '更想粘着他，怕好景不长', s: 1 },
      { t: '有点不习惯，想躲一躲', s: 2 },
      { t: '心里甜，又忍不住想他图什么', s: 3 } ] },
    { q: '分开旅行一周，你的状态是？', opts: [
      { t: '每天聊两句，各自玩得开心', s: 0 },
      { t: '想他想到睡不着，频繁发消息', s: 1 },
      { t: '如鱼得水，自由真好', s: 2 },
      { t: '白天没事，夜里偷偷想他', s: 3 } ] }
  ];

  var LETTERS = ['A', 'B', 'C', 'D'];
  var qTitle = document.getElementById('qTitle');
  var optsBox = document.getElementById('opts');
  var progressText = document.getElementById('progressText');
  var barFill = document.getElementById('barFill');
  var overlay = document.getElementById('overlay');
  var toast = document.getElementById('toast');
  var cardImgWrap = document.getElementById('cardImgWrap');
  var cardImg = document.getElementById('cardImg');
  var toastTimer = null;
  var current = 0;
  var scores = [0, 0, 0, 0];
  var result = TYPES[3];

  function showToast(text) {
    toast.textContent = text;
    toast.className = 'toast show';
    if (toastTimer) { clearTimeout(toastTimer); }
    toastTimer = setTimeout(function () { toast.className = 'toast'; }, 2600);
  }

  function renderQuestion() {
    var item = QUESTIONS[current];
    progressText.textContent = '第 ' + (current + 1) + ' / ' + QUESTIONS.length + ' 题';
    barFill.style.width = Math.round(current / QUESTIONS.length * 100) + '%';
    qTitle.textContent = item.q;
    optsBox.innerHTML = '';
    for (var i = 0; i < item.opts.length; i++) {
      (function (opt, idx) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'opt';
        var letter = document.createElement('span');
        letter.className = 'letter';
        letter.textContent = LETTERS[idx];
        btn.appendChild(letter);
        btn.appendChild(document.createTextNode(opt.t));
        btn.addEventListener('click', function () { choose(opt.s); });
        optsBox.appendChild(btn);
      })(item.opts[i], i);
    }
  }

  function choose(scoreIdx) {
    scores[scoreIdx] += 1;
    current += 1;
    if (current < QUESTIONS.length) {
      renderQuestion();
    } else {
      barFill.style.width = '100%';
      showResult();
    }
  }

  function pickResult() {
    var best = 0;
    for (var i = 1; i < scores.length; i++) {
      if (scores[i] > scores[best]) { best = i; }
    }
    return TYPES[best];
  }

  function showResult() {
    result = pickResult();
    document.getElementById('rName').textContent = result.name;
    document.getElementById('rTag').textContent = result.tag;
    document.getElementById('rLine').textContent = result.line;
    document.getElementById('rWord').textContent = result.word;
    document.getElementById('rCharge').textContent = result.charge;
    cardImgWrap.style.display = 'none';
    overlay.className = 'overlay show';
    overlay.scrollTop = 0;
  }

  function reset() {
    current = 0;
    scores = [0, 0, 0, 0, 0, 0];
    overlay.className = 'overlay';
    renderQuestion();
    window.scrollTo(0, 0);
  }

  function wrapText(ctx, text, maxWidth) {
    var lines = [];
    var line = '';
    for (var i = 0; i < text.length; i++) {
      var test = line + text.charAt(i);
      if (ctx.measureText(test).width > maxWidth && line) {
        lines.push(line);
        line = text.charAt(i);
      } else {
        line = test;
      }
    }
    if (line) { lines.push(line); }
    return lines;
  }

  function drawCard() {
    var canvas = document.getElementById('cardCanvas');
    var ctx = canvas.getContext('2d');
    var grad = ctx.createLinearGradient(0, 0, 0, 1200);
    grad.addColorStop(0, '#fff8f1');
    grad.addColorStop(1, '#ffd9e2');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 900, 1200);
    ctx.strokeStyle = 'rgba(214,110,140,0.55)';
    ctx.lineWidth = 4;
    ctx.strokeRect(46, 46, 808, 1108);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#f27ba0';
    ctx.beginPath();
    ctx.moveTo(450, 292);
    ctx.bezierCurveTo(360, 228, 372, 138, 432, 138);
    ctx.bezierCurveTo(442, 138, 448, 146, 450, 154);
    ctx.bezierCurveTo(452, 146, 458, 138, 468, 138);
    ctx.bezierCurveTo(528, 138, 540, 228, 450, 292);
    ctx.fill();
    ctx.fillStyle = '#c46a86';
    ctx.font = '34px sans-serif';
    ctx.fillText('我 的 依 恋 类 型 是', 450, 380);
    ctx.fillStyle = '#b02a52';
    ctx.font = 'bold 104px sans-serif';
    ctx.fillText(result.name, 450, 510);
    ctx.fillStyle = '#e7548a';
    ctx.font = 'bold 42px sans-serif';
    ctx.fillText(result.tag, 450, 592);
    ctx.fillStyle = '#7a4a58';
    ctx.font = '40px sans-serif';
    var lines = wrapText(ctx, result.line, 660);
    for (var i = 0; i < lines.length; i++) {
      ctx.fillText(lines[i], 450, 688 + i * 62);
    }
    var metaY = 688 + lines.length * 62 + 56;
    ctx.fillStyle = '#c46a86';
    ctx.font = '36px sans-serif';
    ctx.fillText('关键词 ' + result.word + ' · 最需要 ' + result.charge, 450, metaY);
    ctx.fillStyle = '#b98a97';
    ctx.font = '32px sans-serif';
    ctx.fillText('测测你的依恋类型 · 仅供娱乐', 450, 1092);
    return canvas.toDataURL('image/png');
  }

  function showCardImage(dataUrl, tip) {
    cardImg.src = dataUrl;
    cardImgWrap.style.display = 'block';
    showToast(tip);
    setTimeout(function () {
      overlay.scrollTop = overlay.scrollHeight;
    }, 60);
  }

  function miniTool() {
    if (window.xhs && window.xhs.miniTool) { return window.xhs.miniTool; }
    return null;
  }

  document.getElementById('btnSave').addEventListener('click', function () {
    var dataUrl = drawCard();
    var mt = miniTool();
    if (mt && mt.saveImageToPhotosAlbum) {
      mt.saveImageToPhotosAlbum({ image: dataUrl }).then(function () {
        showToast('已保存到相册');
      }).catch(function () {
        showCardImage(dataUrl, '长按下方图片保存');
      });
    } else {
      showCardImage(dataUrl, '长按下方图片保存');
    }
  });

  document.getElementById('btnPost').addEventListener('click', function () {
    var dataUrl = drawCard();
    var mt = miniTool();
    if (mt && mt.postNote) {
      mt.postNote({
        pageType: 'photo_publish',
        title: '我的依恋类型是' + result.name,
        content: result.tag + '。' + result.line + ' 关键词：' + result.word + '。来测测你的依恋类型，你是哪一型？',
        images: [dataUrl]
      }).then(function () {
        showToast('已打开笔记发布页');
      }).catch(function () {
        showCardImage(dataUrl, '先保存卡片，再发笔记晒出来');
      });
    } else {
      showCardImage(dataUrl, '先保存卡片，再发笔记晒出来');
    }
  });

  document.getElementById('btnAgain').addEventListener('click', reset);
  overlay.addEventListener('click', function (ev) {
    if (ev.target === overlay) { reset(); }
  });

  renderQuestion();
})();
