(function () {
  'use strict';

  var TYPES = [
    { name: '清冷观察者', tag: '表面安静，什么都看在眼里',
      line: '你不爱抢话，但谁真心谁假意，你心里门儿清。朋友以为你佛系，其实你只是懒得拆穿。',
      word: '看破不说破', charge: '独处看书听歌' },
    { name: '热烈小太阳', tag: '表面大大咧咧，心思比谁都细',
      line: '你是朋友的开心果，谁难过都来找你。可你自己的不开心，总是笑一笑就藏起来了。',
      word: '照亮别人', charge: '和朋友贴贴' },
    { name: '嘴硬心软派', tag: '表面不在乎，心里比谁都重感情',
      line: '你嘴上说随便，心里记着每个人的喜好。被误会时不解释，转头自己难受好久。',
      word: '口是心非', charge: '被坚定地选择' },
    { name: '独处充电型', tag: '表面好相处，需要一个人回血',
      line: '你不是不合群，只是热闹过后必须关门充电。独处不是孤单，是你给自己的假期。',
      word: '自我修复', charge: '关门宅家放空' },
    { name: '浪漫幻想家', tag: '表面随和，心里住着小剧场',
      line: '一首歌、一片晚霞都能让你想很多。你相信缘分，也相信生活会偷偷给你惊喜。',
      word: '心里有光', charge: '看晚霞听老歌' },
    { name: '沉稳大女主', tag: '表面温柔，主意比谁都正',
      line: '你不吵不闹，但大事从不含糊。别人还在纠结，你已经默默把路走出来了。',
      word: '稳稳拿捏', charge: '把事情一件件做成' }
  ];

  var QUESTIONS = [
    { q: '周末空出来，你最想做什么？', opts: [
      { t: '约朋友出去玩，热闹才开心', s: 1 },
      { t: '关门宅家，谁也别找我', s: 3 },
      { t: '去一个没去过的地方走走', s: 4 },
      { t: '把积压的事一件件清掉', s: 5 } ] },
    { q: '朋友半夜发来一长段 emo，你会？', opts: [
      { t: '认真看完，一句句回她', s: 2 },
      { t: '发语音哄她，逗她开心', s: 1 },
      { t: '冷静帮她分析问题出在哪', s: 0 },
      { t: '让她先睡一觉，明天再说', s: 5 } ] },
    { q: '你最受不了哪种感觉？', opts: [
      { t: '被误会了还解释不清', s: 2 },
      { t: '无聊到发慌，没事可做', s: 1 },
      { t: '心事被人一眼看穿', s: 0 },
      { t: '被迫社交一整天', s: 3 } ] },
    { q: '突然收到一束花，你第一反应是？', opts: [
      { t: '拍照发朋友圈，开心要分享', s: 1 },
      { t: '心里开花，表面装淡定', s: 2 },
      { t: '猜是谁送的、为什么送', s: 0 },
      { t: '抱着花傻笑好半天', s: 4 } ] },
    { q: '如果能拥有一天超能力，你选？', opts: [
      { t: '读懂所有人的心思', s: 0 },
      { t: '让身边的人都开心起来', s: 1 },
      { t: '去任何想去的地方', s: 4 },
      { t: '一个人待着，不被任何人打扰', s: 3 } ] },
    { q: '深夜睡不着，你脑子里在转什么？', opts: [
      { t: '白天哪句话是不是说错了', s: 2 },
      { t: '明天的计划排好了没有', s: 5 },
      { t: '一个还没实现的梦想', s: 4 },
      { t: '什么都不想，刷手机放空', s: 3 } ] }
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
  var scores = [0, 0, 0, 0, 0, 0];
  var result = TYPES[2];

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
    grad.addColorStop(0, '#2b2135');
    grad.addColorStop(1, '#54386b');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 900, 1200);
    ctx.strokeStyle = 'rgba(255,183,205,0.65)';
    ctx.lineWidth = 4;
    ctx.strokeRect(46, 46, 808, 1108);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffd98a';
    ctx.beginPath();
    ctx.arc(450, 215, 62, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#382a47';
    ctx.beginPath();
    ctx.arc(482, 196, 54, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#d9b8e6';
    ctx.font = '34px sans-serif';
    ctx.fillText('我 的 隐 藏 人 格 是', 450, 380);
    ctx.fillStyle = '#fff7fb';
    ctx.font = 'bold 104px sans-serif';
    ctx.fillText(result.name, 450, 510);
    ctx.fillStyle = '#ffb7cd';
    ctx.font = 'bold 42px sans-serif';
    ctx.fillText(result.tag, 450, 592);
    ctx.fillStyle = '#e9dcf4';
    ctx.font = '40px sans-serif';
    var lines = wrapText(ctx, result.line, 660);
    for (var i = 0; i < lines.length; i++) {
      ctx.fillText(lines[i], 450, 688 + i * 62);
    }
    var metaY = 688 + lines.length * 62 + 56;
    ctx.fillStyle = '#d9b8e6';
    ctx.font = '36px sans-serif';
    ctx.fillText('关键词 ' + result.word + ' · 充电方式 ' + result.charge, 450, metaY);
    ctx.fillStyle = '#b795cc';
    ctx.font = '32px sans-serif';
    ctx.fillText('测测你的隐藏人格 · 仅供娱乐', 450, 1092);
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
        title: '我的隐藏人格是' + result.name,
        content: result.tag + '。' + result.line + ' 关键词：' + result.word + '。来测测你的隐藏人格，你是哪一面？',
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
