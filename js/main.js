/* ============================================================
   ２番くじ LP — メインスクリプト（リデザイン版）
   Vanilla JS / フレームワークなし
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ----------------------------------------------------------
     パーティクルエフェクト（ヒーロー背景）
     ---------------------------------------------------------- */
  const canvas = document.getElementById('particles-canvas');
  const ctx = canvas.getContext('2d');

  /* キャンバスサイズをウィンドウに合わせる */
  const resizeCanvas = () => {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas, { passive: true });

  /* パーティクルの設定 */
  const PARTICLE_COUNT = 60;
  const particles = [];

  /* パーティクルの色（ゴールド・シアン・パープル） */
  const COLORS = [
    'rgba(232,184,75,',
    'rgba(34,211,238,',
    'rgba(147,51,234,',
    'rgba(244,114,182,',
  ];

  /* 各パーティクルの初期化 */
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    particles.push({
      x:       Math.random() * window.innerWidth,
      y:       Math.random() * window.innerHeight,
      r:       Math.random() * 2 + 0.5,     /* 半径 */
      vx:      (Math.random() - 0.5) * 0.4, /* X速度 */
      vy:      (Math.random() - 0.5) * 0.4, /* Y速度 */
      opacity: Math.random() * 0.6 + 0.2,
      color:   COLORS[Math.floor(Math.random() * COLORS.length)],
      pulse:   Math.random() * Math.PI * 2, /* 点滅オフセット */
    });
  }

  /* アニメーションループ */
  const animateParticles = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p) => {
      /* 移動 */
      p.x += p.vx;
      p.y += p.vy;
      p.pulse += 0.02;

      /* 画面端で折り返し */
      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;

      /* 点滅エフェクト */
      const alpha = p.opacity * (0.6 + 0.4 * Math.sin(p.pulse));

      /* 描画 */
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color + alpha + ')';
      ctx.fill();

      /* グロー（大きな円で擬似的に表現） */
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * 3, 0, Math.PI * 2);
      ctx.fillStyle = p.color + (alpha * 0.15) + ')';
      ctx.fill();
    });

    requestAnimationFrame(animateParticles);
  };

  animateParticles();


  /* ----------------------------------------------------------
     ヘッダー：スクロールで背景を追加
     ---------------------------------------------------------- */
  const header = document.querySelector('.header');

  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });


  /* ----------------------------------------------------------
     フェードインアニメーション（Intersection Observer）
     ---------------------------------------------------------- */
  const fadeTargets = document.querySelectorAll('.fade-in');

  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        fadeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  fadeTargets.forEach((el) => fadeObserver.observe(el));


  /* ----------------------------------------------------------
     カウントアップ（stat-highlight）
     ---------------------------------------------------------- */
  const statNums = document.querySelectorAll('[data-count]');

  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const el       = entry.target;
      const target   = parseInt(el.dataset.count, 10);
      const suffix   = el.dataset.suffix || '';
      const duration = 1800;
      const start    = performance.now();

      /* イージング: ease-out cubic */
      const easeOut = (t) => 1 - Math.pow(1 - t, 3);

      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const value    = Math.round(easeOut(progress) * target);
        el.textContent = value.toLocaleString('ja-JP') + suffix;
        if (progress < 1) requestAnimationFrame(tick);
      };

      requestAnimationFrame(tick);
      countObserver.unobserve(el);
    });
  }, { threshold: 0.5 });

  statNums.forEach((el) => countObserver.observe(el));


  /* ----------------------------------------------------------
     FAQアコーディオン
     ---------------------------------------------------------- */
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach((item) => {
    item.querySelector('.faq-item__question').addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');

      /* 他を全部閉じる */
      faqItems.forEach((other) => {
        other.classList.remove('is-open');
        other.querySelector('.faq-item__question').setAttribute('aria-expanded', 'false');
      });

      /* クリックしたものをトグル */
      if (!isOpen) {
        item.classList.add('is-open');
        item.querySelector('.faq-item__question').setAttribute('aria-expanded', 'true');
      }
    });
  });


  /* ----------------------------------------------------------
     SNSシェアボタン
     ---------------------------------------------------------- */
  document.querySelectorAll('.share-btn[data-share]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const text = '２番くじ、2026年5月発売決定！ #２番くじ #ハズレなし';
      const url  = encodeURIComponent(window.location.href);
      const enc  = encodeURIComponent(text);
      let shareUrl = '';

      if (btn.dataset.share === 'x') {
        shareUrl = `https://x.com/intent/tweet?text=${enc}&url=${url}`;
      } else if (btn.dataset.share === 'line') {
        shareUrl = `https://social-plugins.line.me/lineit/share?url=${url}&text=${enc}`;
      }

      if (shareUrl) window.open(shareUrl, '_blank', 'width=600,height=400,noopener,noreferrer');
    });
  });


  /* ----------------------------------------------------------
     店舗検索ボタン（デモ用）
     ---------------------------------------------------------- */
  document.querySelectorAll('#store-search-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      alert('現在、店舗検索ページを準備中です。\n全国のコンビニ・ホビーショップで取り扱い予定！');
    });
  });

});
