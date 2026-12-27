(function () {
  'use strict';

  var RESULTS = [
    { month: '一月', title: '桃花在新年第一面里', line: '跨年没说出口的那句新年快乐，有人记了一整年，年初就来找你了。', flower: '梅花', word: '开门见喜' },
    { month: '二月', title: '桃花在情人节的余温里', line: '别人过完节就散了，你的那个人偏偏在节后才敢靠近。', flower: '山茶', word: '迟到但到' },
    { month: '三月', title: '桃花在旧人回头里', line: '那句没说完的话，会有人接着说完，这次别躲。', flower: '桃花', word: '春风有信' },
    { month: '四月', title: '桃花在朋友的朋友里', line: '闺蜜局上多看你两眼的那个人，散场后会来加你。', flower: '樱花', word: '近水楼台' },
    { month: '五月', title: '桃花在出门走走里', line: '宅着等不到，出去玩一趟，心动就藏在半路上。', flower: '蔷薇', word: '说走就走' },
    { month: '六月', title: '桃花在夏天的晚风里', line: '一杯冰饮、一场夜聊，暧昧会在这个月悄悄升温。', flower: '栀子', word: '晚风告白' },
    { month: '七月', title: '桃花在热烈的直球里', line: '这个月遇到的人不绕弯子，喜欢就明说，你招架得住。', flower: '荷花', word: '直球选手' },
    { month: '八月', title: '桃花在异地重逢里', line: '隔着城市想念的人，会在八月站到你面前。', flower: '紫薇', word: '久别重逢' },
    { month: '九月', title: '桃花在秋天的认真里', line: '玩闹的心收一收，这个月来的人是冲着长久来的。', flower: '桂花', word: '细水长流' },
    { month: '十月', title: '桃花在丰收的偏爱里', line: '你忙你的，他在旁边默默递水，偏爱都藏在小事里。', flower: '菊花', word: '被偏爱着' },
    { month: '十一月', title: '桃花在冬日暖阳里', line: '天越冷，靠近你的人越真，围巾和拥抱都会有。', flower: '水仙', word: '冬日可亲' },
    { month: '十二月', title: '桃花在压轴的惊喜里', line: '好事压轴登场，年底的这一场心动，值得等一整年。', flower: '腊梅', word: '压轴登场' }
  ];

  var grid = document.getElementById('grid');
  var hint = document.getElementById('hint');
  var overlay = document.getElementById('overlay');
  var toast = document.getElementById('toast');
  var current = null;
  var busy = false;
  var toastTimer = null;

  function flowerSvg() {
    var petals = '';
    for (var i = 0; i < 5; i++) {
      var angle = i * 72;
      petals += '<ellipse cx="22" cy="12" rx="7.5" ry="11" fill="#f7a8bf" transform="rotate(' + angle + ' 22 22)"/>';
    }
    return '<svg class="flower" viewBox="0 0 44 44" aria-hidden="true">' + petals +
      '<circle cx="22" cy="22" r="5.5" fill="#f6c453"/></svg>';
  }

  function buildCards() {
    grid.innerHTML = '';
    for (var i = 0; i < 12; i++) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'card';
      btn.setAttribute('aria-label', '第' + (i + 1) + '张桃花签');
      btn.innerHTML = flowerSvg() + '<span class="sign">桃花签</span>';
      grid.appendChild(btn);
    }
  }

  function showToast(text) {
    toast.textContent = text;
    toast.className = 'toast show';
    if (toastTimer) { clearTimeout(toastTimer); }
    toastTimer = setTimeout(function () { toast.className = 'toast'; }, 2600);
  }

  function shuffledResults() {
    var arr = RESULTS.slice();
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr;
  }

  var deck = shuffledResults();

  function pick(index, cardEl) {
    if (busy) { return; }
    busy = true;
    current = deck[index];
    var cards = grid.children;
    for (var i = 0; i < cards.length; i++) {
      cards[i].className = 'card' + (i === index ? ' picked' : ' dim');
    }
    hint.textContent = '桃花签翻开啦';
    setTimeout(function () {
      document.getElementById('rMonth').textContent = current.month;
      document.getElementById('rTitle').textContent = current.title;
      document.getElementById('rLine').textContent = current.line;
      document.getElementById('rMeta').innerHTML =
        '幸运花 <b>' + current.flower + '</b> · 关键词 <b>' + current.word + '</b>';
      document.getElementById('cardImgBox').className = 'cardimg';
      overlay.className = 'overlay show';
      busy = false;
    }, 420);
  }

  function reset() {
    overlay.className = 'overlay';
    deck = shuffledResults();
    current = null;
    hint.textContent = '点一张花签，看看桃花在哪儿等你';
    buildCards();
  }

  function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
    var chars = text.split('');
    var line = '';
    var yy = y;
    for (var i = 0; i < chars.length; i++) {
      var test = line + chars[i];
      if (ctx.measureText(test).width > maxWidth && line) {
        ctx.fillText(line, x, yy);
        line = chars[i];
        yy += lineHeight;
      } else {
        line = test;
      }
    }
    if (line) { ctx.fillText(line, x, yy); }
    return yy;
  }

  function drawCard() {
    var canvas = document.getElementById('cardCanvas');
    var ctx = canvas.getContext('2d');
    var grad = ctx.createLinearGradient(0, 0, 0, 1200);
    grad.addColorStop(0, '#fff7f3');
    grad.addColorStop(0.55, '#ffe9ee');
    grad.addColorStop(1, '#ffd3e0');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 900, 1200);
    ctx.strokeStyle = '#f3b8ca';
    ctx.lineWidth = 4;
    ctx.strokeRect(36, 36, 828, 1128);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#c26a8a';
    ctx.font = '34px "PingFang SC", "Microsoft YaHei", sans-serif';
    ctx.fillText('2 0 2 7 你 的 桃 花 月', 450, 150);
    ctx.fillStyle = '#d93a6b';
    ctx.font = 'bold 150px "PingFang SC", "Microsoft YaHei", sans-serif';
    ctx.fillText(current.month, 450, 360);
    ctx.fillStyle = '#7a1f45';
    ctx.font = 'bold 52px "PingFang SC", "Microsoft YaHei", sans-serif';
    ctx.fillText(current.title, 450, 480);
    ctx.fillStyle = '#8a4a63';
    ctx.font = '40px "PingFang SC", "Microsoft YaHei", sans-serif';
    wrapText(ctx, current.line, 450, 590, 680, 62);
    ctx.fillStyle = '#a55d7a';
    ctx.font = '38px "PingFang SC", "Microsoft YaHei", sans-serif';
    ctx.fillText('幸运花 ' + current.flower + ' · 关键词 ' + current.word, 450, 850);
    ctx.fillStyle = '#bd8a9c';
    ctx.font = '32px "PingFang SC", "Microsoft YaHei", sans-serif';
    ctx.fillText('来抽你的桃花月，看看藏在哪个月', 450, 1060);
    return canvas.toDataURL('image/png');
  }

  function miniTool() {
    return (window.xhs && window.xhs.miniTool) || null;
  }

  function showCardImage(dataUrl) {
    var img = document.getElementById('cardImg');
    img.src = dataUrl;
    document.getElementById('cardImgBox').className = 'cardimg show';
    showToast('长按下方图片保存');
  }

  function onSave() {
    if (!current) { return; }
    var dataUrl = drawCard();
    var mt = miniTool();
    if (mt && typeof mt.saveImageToPhotosAlbum === 'function') {
      mt.saveImageToPhotosAlbum({ filePath: dataUrl }).then(function () {
        showToast('已保存到相册');
      }).catch(function () {
        showCardImage(dataUrl);
      });
    } else {
      showCardImage(dataUrl);
    }
  }

  function onPost() {
    if (!current) { return; }
    var dataUrl = drawCard();
    var mt = miniTool();
    if (mt && typeof mt.postNote === 'function') {
      mt.postNote({
        title: '我的桃花月是' + current.month,
        content: '抽了桃花签，2027我的桃花藏在' + current.month + '，' + current.title + '。姐妹们也来抽抽你的桃花月！',
        pageType: 'photo_publish',
        mediaInfo: { image_resources: [{ url: dataUrl }] }
      }).catch(function () {
        showToast('没拉起发布页，先保存卡片再发吧');
        showCardImage(dataUrl);
      });
    } else {
      showToast('先保存卡片，再发笔记晒出来');
      showCardImage(dataUrl);
    }
  }

  grid.addEventListener('click', function (event) {
    var el = event.target;
    while (el && el !== grid && !(el.classList && el.classList.contains('card'))) {
      el = el.parentNode;
    }
    if (!el || el === grid) { return; }
    var cards = grid.children;
    for (var i = 0; i < cards.length; i++) {
      if (cards[i] === el) { pick(i, el); return; }
    }
  });

  document.getElementById('btnSave').addEventListener('click', onSave);
  document.getElementById('btnPost').addEventListener('click', onPost);
  document.getElementById('btnAgain').addEventListener('click', reset);
  overlay.addEventListener('click', function (event) {
    if (event.target === overlay) { reset(); }
  });

  buildCards();
}());
