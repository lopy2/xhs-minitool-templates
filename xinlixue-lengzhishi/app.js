(function () {
  'use strict';
  var QUESTIONS = [
    { q: '人的记忆像录像一样，会原样保存下来。', answer: false,
      why: '记忆每次被想起，都可能被悄悄改写一点，所以两个人回忆同一件事，细节常常对不上。' },
    { q: '没做完的事，比做完的事更容易被记住。', answer: true,
      why: '这叫蔡格尼克效应。电视剧卡在关键处下集见，就是在用这一招勾着你。' },
    { q: '一心多用时，大脑真的在同时处理好几件事。', answer: false,
      why: '大脑其实是在几件事之间快速切换，每切换一次都要花力气，所以越忙越容易出错。' },
    { q: '把情绪说出名字，有助于让它平静一点。', answer: true,
      why: '说出「我现在很委屈」，大脑会从被情绪淹没，切换到观察情绪，强度就降下来了。' },
    { q: '睡个好觉，对记住新东西没什么帮助。', answer: false,
      why: '睡眠时大脑会整理白天学的东西。熬夜背书不如睡一觉，明天记得更牢。' },
    { q: '第一个听到的价格，会影响你觉得贵还是便宜。', answer: true,
      why: '这叫锚定效应。先标一个高价再打折，你会觉得捡了大便宜，就是这个道理。' },
    { q: '人越多的时候，每个人反而可能更不主动帮忙。', answer: true,
      why: '这叫旁观者效应：大家都觉得「别人会管」，责任就被摊薄了。直接点名求助更管用。' },
    { q: '笑声会传染，听到别人笑，自己也更容易笑。', answer: true,
      why: '大脑会自动模仿周围人的表情，喜剧节目里加罐头笑声，就是为了带你一起笑。' }
  ];
  var qTitle = document.getElementById('qTitle');
  var optsBox = document.getElementById('opts');
  var feedback = document.getElementById('feedback');
  var btnNext = document.getElementById('btnNext');
  var progressText = document.getElementById('progressText');
  var barFill = document.getElementById('barFill');
  var overlay = document.getElementById('overlay');
  var toast = document.getElementById('toast');
  var cardImgWrap = document.getElementById('cardImgWrap');
  var cardImg = document.getElementById('cardImg');
  var toastTimer = null;
  var current = 0;
  var score = 0;
  var locked = false;
  var result = { title: '', line: '', word: '', charge: '' };

  function showToast(text) {
    toast.textContent = text;
    toast.className = 'toast show';
    if (toastTimer) { clearTimeout(toastTimer); }
    toastTimer = setTimeout(function () { toast.className = 'toast'; }, 2600);
  }
  function renderQuestion() {
    var item = QUESTIONS[current];
    locked = false;
    progressText.textContent = '第 ' + (current + 1) + ' / ' + QUESTIONS.length + ' 题';
    barFill.style.width = Math.round(current / QUESTIONS.length * 100) + '%';
    qTitle.textContent = item.q;
    feedback.style.display = 'none';
    btnNext.style.display = 'none';
    optsBox.innerHTML = '';
    var choices = [{ t: '是真的', v: true }, { t: '是假的', v: false }];
    for (var i = 0; i < choices.length; i++) {
      (function (choice) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'opt';
        btn.textContent = choice.t;
        btn.addEventListener('click', function () { choose(choice.v, btn); });
        optsBox.appendChild(btn);
      })(choices[i]);
    }
  }
  function choose(value, btn) {
    if (locked) { return; }
    locked = true;
    var item = QUESTIONS[current];
    var right = value === item.answer;
    if (right) { score += 1; }
    btn.style.borderColor = right ? '#1d9e75' : '#e05b6b';
    btn.style.background = right ? '#d9f2e4' : '#fde7ea';
    feedback.innerHTML = '';
    var head = document.createElement('b');
    head.textContent = right ? '答对了。' : '答错了，这句是' + (item.answer ? '真的。' : '假的。');
    feedback.appendChild(head);
    feedback.appendChild(document.createTextNode(item.why));
    feedback.style.display = 'block';
    btnNext.textContent = current === QUESTIONS.length - 1 ? '看我的成绩' : '下一题';
    btnNext.style.display = 'block';
  }
  btnNext.addEventListener('click', function () {
    current += 1;
    if (current < QUESTIONS.length) { renderQuestion(); }
    else { barFill.style.width = '100%'; showResult(); }
  });
  function grade() {
    if (score === 8) { return { title: '心理学小达人', word: '全对选手', charge: '保持好奇心',
      line: '8 题全对，你对人心和大脑的理解已经超过大多数人了。' }; }
    if (score >= 6) { return { title: '观察力很强', word: '人间清醒', charge: '多留意生活里的小规律',
      line: '答对 ' + score + ' 题，你很会观察人，差一点就全对了。' }; }
    if (score >= 4) { return { title: '正在觉醒', word: '潜力股', charge: '睡个好觉，记得更牢',
      line: '答对 ' + score + ' 题，心理学的大门已经为你打开一半了。' }; }
    return { title: '好奇宝宝', word: '新大陆发现者', charge: '从记住一个冷知识开始',
      line: '答对 ' + score + ' 题没关系，说明今天每一题对你都是新知识，赚到了。' };
  }
  function showResult() {
    result = grade();
    document.getElementById('rName').textContent = '答对 ' + score + ' 题';
    document.getElementById('rTag').textContent = result.title;
    document.getElementById('rLine').textContent = result.line;
    document.getElementById('rWord').textContent = result.word;
    document.getElementById('rCharge').textContent = result.charge;
    cardImgWrap.style.display = 'none';
    overlay.className = 'overlay show';
    overlay.scrollTop = 0;
  }
  function reset() {
    current = 0; score = 0;
    overlay.className = 'overlay';
    renderQuestion();
    window.scrollTo(0, 0);
  }
  function wrapText(ctx, text, maxWidth) {
    var lines = []; var line = '';
    for (var i = 0; i < text.length; i++) {
      var test = line + text.charAt(i);
      if (ctx.measureText(test).width > maxWidth && line) { lines.push(line); line = text.charAt(i); }
      else { line = test; }
    }
    if (line) { lines.push(line); }
    return lines;
  }
  function drawCard() {
    var canvas = document.getElementById('cardCanvas');
    var ctx = canvas.getContext('2d');
    var grad = ctx.createLinearGradient(0, 0, 0, 1200);
    grad.addColorStop(0, '#f4faf5'); grad.addColorStop(1, '#cfe9dd');
    ctx.fillStyle = grad; ctx.fillRect(0, 0, 900, 1200);
    ctx.strokeStyle = 'rgba(29,158,117,0.55)'; ctx.lineWidth = 4;
    ctx.strokeRect(46, 46, 808, 1108);
    ctx.textAlign = 'center';
    ctx.strokeStyle = '#1d9e75'; ctx.lineWidth = 10;
    ctx.beginPath(); ctx.arc(450, 215, 72, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#14684a'; ctx.font = 'bold 92px sans-serif';
    ctx.fillText('?', 450, 248);
    ctx.fillStyle = '#5b8a72'; ctx.font = '34px sans-serif';
    ctx.fillText('心 理 学 冷 知 识 挑 战', 450, 380);
    ctx.fillStyle = '#14684a'; ctx.font = 'bold 104px sans-serif';
    ctx.fillText('答对 ' + score + ' 题', 450, 510);
    ctx.fillStyle = '#1d9e75'; ctx.font = 'bold 46px sans-serif';
    ctx.fillText(result.title, 450, 592);
    ctx.fillStyle = '#47685a'; ctx.font = '40px sans-serif';
    var lines = wrapText(ctx, result.line, 660);
    for (var i = 0; i < lines.length; i++) { ctx.fillText(lines[i], 450, 688 + i * 62); }
    ctx.fillStyle = '#5b8a72'; ctx.font = '36px sans-serif';
    ctx.fillText('称号 ' + result.word, 450, 688 + lines.length * 62 + 56);
    ctx.fillStyle = '#8aa797'; ctx.font = '32px sans-serif';
    ctx.fillText('心理学冷知识挑战 · 仅供学习娱乐', 450, 1092);
    return canvas.toDataURL('image/png');
  }
  function showCardImage(dataUrl, tip) {
    cardImg.src = dataUrl;
    cardImgWrap.style.display = 'block';
    showToast(tip);
    setTimeout(function () { overlay.scrollTop = overlay.scrollHeight; }, 60);
  }
  function miniTool() {
    if (window.xhs && window.xhs.miniTool) { return window.xhs.miniTool; }
    return null;
  }
  document.getElementById('btnSave').addEventListener('click', function () {
    var dataUrl = drawCard(); var mt = miniTool();
    if (mt && mt.saveImageToPhotosAlbum) {
      mt.saveImageToPhotosAlbum({ image: dataUrl }).then(function () { showToast('已保存到相册'); })
        .catch(function () { showCardImage(dataUrl, '长按下方图片保存'); });
    } else { showCardImage(dataUrl, '长按下方图片保存'); }
  });
  document.getElementById('btnPost').addEventListener('click', function () {
    var dataUrl = drawCard(); var mt = miniTool();
    if (mt && mt.postNote) {
      mt.postNote({ pageType: 'photo_publish',
        title: '心理学冷知识我答对了' + score + '题',
        content: result.line + ' 8 道心理学冷知识判断题，你能答对几题？',
        images: [dataUrl] }).then(function () { showToast('已打开笔记发布页'); })
        .catch(function () { showCardImage(dataUrl, '先保存卡片，再发笔记晒出来'); });
    } else { showCardImage(dataUrl, '先保存卡片，再发笔记晒出来'); }
  });
  document.getElementById('btnAgain').addEventListener('click', reset);
  overlay.addEventListener('click', function (ev) { if (ev.target === overlay) { reset(); } });
  renderQuestion();
})();
