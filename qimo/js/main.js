/* ==========================================================================
   雪域拾遗 · 藏族文化  —— 全站交互脚本
   说明：原生 JavaScript，无任何第三方依赖。各模块用存在性判断，可跨页面复用。
   ========================================================================== */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------
     1. 移动端导航菜单
     ------------------------------------------------------------------ */
  (function initNav() {
    var toggle = document.querySelector('.nav-toggle');
    var links = document.querySelector('.nav-links');
    if (!toggle || !links) return;

    function close() {
      links.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    }

    toggle.addEventListener('click', function () {
      var opened = links.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', opened ? 'true' : 'false');
    });

    // 点击菜单项后收起，避免遮挡页面内容
    links.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') close();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') close();
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 960) close();
    });
  })();

  /* ------------------------------------------------------------------
     2. 背景音乐开关
     浏览器禁止无交互自动播放，所以默认静音等待用户点击。
     ------------------------------------------------------------------ */
  (function initAudio() {
    var audio = document.getElementById('siteAudio');
    var btn = document.querySelector('.audio-btn');
    if (!audio || !btn) return;

    var label = btn.querySelector('.audio-label');

    function render(playing) {
      btn.classList.toggle('is-playing', playing);
      btn.setAttribute('aria-pressed', playing ? 'true' : 'false');
      if (label) label.textContent = playing ? '音乐播放中' : '背景音乐';
      btn.title = playing ? '点击暂停背景音乐' : '点击播放背景音乐';
    }

    btn.addEventListener('click', function () {
      if (audio.paused) {
        audio.volume = 0.35;
        var p = audio.play();
        // 播放失败（如浏览器策略或文件缺失）时回退到未播放状态
        if (p && typeof p.catch === 'function') {
          p.then(function () { render(true); }).catch(function () { render(false); });
        } else {
          render(true);
        }
      } else {
        audio.pause();
        render(false);
      }
    });

    audio.addEventListener('ended', function () { render(false); });
    render(false);
  })();

  /* ------------------------------------------------------------------
     3. 首页影像轮播
     ------------------------------------------------------------------ */
  (function initCarousel() {
    var root = document.querySelector('.carousel');
    if (!root) return;

    var slides = Array.prototype.slice.call(root.querySelectorAll('.slide'));
    var dotsWrap = root.querySelector('.carousel__dots');
    var prev = root.querySelector('.carousel__btn--prev');
    var next = root.querySelector('.carousel__btn--next');
    if (slides.length === 0) return;

    var index = 0;
    var timer = null;
    var INTERVAL = 5200;

    // 根据幻灯片数量生成圆点
    var dots = slides.map(function (slide, i) {
      var dot = document.createElement('button');
      dot.type = 'button';
      dot.setAttribute('aria-label', '查看第 ' + (i + 1) + ' 张图片：' + (slide.dataset.title || ''));
      if (i === 0) dot.className = 'is-active';
      dot.addEventListener('click', function () { go(i, true); });
      if (dotsWrap) dotsWrap.appendChild(dot);
      return dot;
    });

    function go(i, userAction) {
      index = (i + slides.length) % slides.length;
      slides.forEach(function (slide, n) {
        var active = n === index;
        slide.classList.toggle('is-active', active);
        slide.setAttribute('aria-hidden', active ? 'false' : 'true');
      });
      dots.forEach(function (dot, n) {
        dot.classList.toggle('is-active', n === index);
      });
      if (userAction) restart();
    }

    function play() {
      if (reduceMotion || timer) return;
      timer = window.setInterval(function () { go(index + 1); }, INTERVAL);
    }
    function stop() {
      window.clearInterval(timer);
      timer = null;
    }
    function restart() {
      stop();
      play();
    }

    if (prev) prev.addEventListener('click', function () { go(index - 1, true); });
    if (next) next.addEventListener('click', function () { go(index + 1, true); });

    root.addEventListener('mouseenter', stop);
    root.addEventListener('mouseleave', play);
    root.addEventListener('focusin', stop);
    root.addEventListener('focusout', function (e) {
      if (!root.contains(e.relatedTarget)) play();
    });

    // 键盘左右方向键切换（焦点在轮播区域内时生效）
    root.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { go(index - 1, true); e.preventDefault(); }
      if (e.key === 'ArrowRight') { go(index + 1, true); e.preventDefault(); }
    });

    go(0);
    play();
  })();

  /* ------------------------------------------------------------------
     4. 藏语小课堂：点击翻出释义
     ------------------------------------------------------------------ */
  (function initVocab() {
    var items = document.querySelectorAll('.vocab__item');
    if (!items.length) return;

    Array.prototype.forEach.call(items, function (item) {
      item.addEventListener('click', function () {
        var open = item.classList.toggle('is-open');
        item.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    });
  })();

  /* ------------------------------------------------------------------
     5. 滚动进入视口时淡入
     ------------------------------------------------------------------ */
  (function initReveal() {
    var items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    if (!('IntersectionObserver' in window) || reduceMotion) {
      Array.prototype.forEach.call(items, function (el) { el.classList.add('is-in'); });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

    Array.prototype.forEach.call(items, function (el) { io.observe(el); });
  })();

  /* ------------------------------------------------------------------
     6. 回到顶部
     ------------------------------------------------------------------ */
  (function initToTop() {
    var btn = document.querySelector('.to-top');
    if (!btn) return;

    function update() {
      btn.classList.toggle('is-visible', window.scrollY > 520);
    }

    window.addEventListener('scroll', update, { passive: true });
    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
      document.body.focus({ preventScroll: true });
    });
    update();
  })();

  /* ------------------------------------------------------------------
     7. 演示视频：检测 videos/demo.mp4 是否存在，缺失时给出友好提示
     ------------------------------------------------------------------ */
  (function initVideo() {
    var frame = document.querySelector('.video-frame');
    if (!frame) return;

    var video = frame.querySelector('video');
    var placeholder = frame.querySelector('.video-placeholder');
    if (!video) return;

    var src = video.getAttribute('data-src');
    if (!src) return;

    fetch(src, { method: 'HEAD' })
      .then(function (res) {
        if (!res.ok) throw new Error('missing');
        video.src = src;
        video.load();
        if (placeholder) placeholder.classList.remove('is-visible');
      })
      .catch(function () {
        if (placeholder) placeholder.classList.add('is-visible');
      });
  })();

  /* ------------------------------------------------------------------
     8. 留言表单校验（前端演示，不提交到服务器）
     ------------------------------------------------------------------ */
  (function initForm() {
    var form = document.querySelector('#contactForm');
    if (!form) return;

    var msg = form.querySelector('.form-msg');

    function setError(input, text) {
      var field = input.closest('.field');
      if (!field) return;
      field.classList.toggle('has-error', Boolean(text));
      var box = field.querySelector('.field-error');
      if (box) box.textContent = text || '';
      input.setAttribute('aria-invalid', text ? 'true' : 'false');
    }

    function validate() {
      var ok = true;
      var firstBad = null;

      var name = form.querySelector('#name');
      if (name) {
        var nameVal = name.value.trim();
        if (nameVal.length < 2) { setError(name, '请填写至少 2 个字的称呼'); ok = false; firstBad = firstBad || name; }
        else setError(name, '');
      }

      var mail = form.querySelector('#email');
      if (mail) {
        var mailVal = mail.value.trim();
        var mailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mailVal);
        if (!mailOk) { setError(mail, '请填写正确的邮箱地址，例如 name@mail.com'); ok = false; firstBad = firstBad || mail; }
        else setError(mail, '');
      }

      var topic = form.querySelector('#topic');
      if (topic && !topic.value) {
        setError(topic, '请选择一个感兴趣的主题'); ok = false; firstBad = firstBad || topic;
      } else if (topic) {
        setError(topic, '');
      }

      var content = form.querySelector('#message');
      if (content) {
        var len = content.value.trim().length;
        if (len < 10) { setError(content, '留言至少 10 个字，方便我们更好地回应'); ok = false; firstBad = firstBad || content; }
        else setError(content, '');
      }

      var agree = form.querySelector('#agree');
      if (agree && !agree.checked) {
        if (msg) {
          msg.textContent = '请先勾选“同意本站使用以上信息与你联系”。';
          msg.className = 'form-msg is-visible is-error';
        }
        ok = false;
        firstBad = firstBad || agree;
      }

      return { ok: ok, firstBad: firstBad };
    }

    // 输入时即时清除错误提示
    form.addEventListener('input', function (e) {
      var field = e.target.closest('.field');
      if (field && field.classList.contains('has-error')) {
        field.classList.remove('has-error');
        var box = field.querySelector('.field-error');
        if (box) box.textContent = '';
      }
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var result = validate();

      if (!msg) return;

      if (!result.ok) {
        msg.className = 'form-msg is-visible is-error';
        if (result.firstBad) result.firstBad.focus();
        return;
      }

      var nameInput = form.querySelector('#name');
      msg.textContent = '感谢你的留言，' + (nameInput ? nameInput.value.trim() : '朋友') +
        '！我们已经收到你的想法（本站为课程作品，表单仅作前端交互演示，不会真正发送）。';
      msg.className = 'form-msg is-visible';
      form.reset();
      Array.prototype.forEach.call(form.querySelectorAll('.field'), function (f) {
        f.classList.remove('has-error');
        var box = f.querySelector('.field-error');
        if (box) box.textContent = '';
      });
      msg.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
    });
  })();

  /* ------------------------------------------------------------------
     9. 导航高亮：滚动到对应区块时联动（仅单页锚点页可用）
     ------------------------------------------------------------------ */
  (function initAnchorNav() {
    var anchors = document.querySelectorAll('.chapter-nav a[href^="#"]');
    if (!anchors.length) return;

    var targets = Array.prototype.map.call(anchors, function (a) {
      return document.querySelector(a.getAttribute('href'));
    });

    if (!('IntersectionObserver' in window)) return;

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var i = targets.indexOf(entry.target);
        if (i < 0) return;
        anchors.forEach(function (a) { a.classList.remove('is-current'); });
        anchors[i].classList.add('is-current');
      });
    }, { rootMargin: '-30% 0px -60% 0px' });

    targets.forEach(function (t) { if (t) io.observe(t); });
  })();
})();