(function () {
  function vnLoadPartial(selector, url) {
    var el = document.querySelector(selector);
    if (!el) return;
    fetch(url)
      .then(function (r) { return r.ok ? r.text() : ''; })
      .then(function (html) {
        if (!html) return;
        el.innerHTML = html;
        vnBindPartialEvents(el);
      })
      .catch(function () {});
  }

  function vnBindPartialEvents(container) {
    container.querySelectorAll('.all_menu > ul > li > a').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var sub = a.nextElementSibling;
        if (sub && sub.tagName === 'UL') {
          e.preventDefault();
          sub.style.display = sub.style.display === 'block' ? 'none' : 'block';
        }
      });
    });
    var openBtn = container.querySelector('.mo_menu');
    if (openBtn) {
      openBtn.addEventListener('click', function () {
        var m = document.querySelector('.all_menu');
        if (m) m.classList.add('on');
      });
    }
    var closeBtn = container.querySelector('.all_menu .close_b');
    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        var m = document.querySelector('.all_menu');
        if (m) m.classList.remove('on');
      });
    }
    container.querySelectorAll('.popup .pop_in .pop_w button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('.popup').forEach(function (p) { p.style.display = 'none'; });
      });
    });
    var bindModal = function (sel, popSel) {
      var b = container.querySelector(sel);
      if (b) {
        b.addEventListener('click', function (e) {
          e.preventDefault();
          var p = document.querySelector(popSel);
          if (p) p.style.display = 'block';
        });
      }
    };
    bindModal('.pri_btn', '.pop01');
    bindModal('.pri_btn02', '.pop02');
    bindModal('.pri_btn03', '.pop03');
  }

  function vnInitCursor() {
    var cursorEl = document.getElementById('cursor');
    if (!cursorEl) return;
    var half = 14;
    var targetX = -40, targetY = -40;
    var curX = -40, curY = -40;
    var ease = 0.85;
    window.addEventListener('mousemove', function (e) {
      targetX = e.clientX;
      targetY = e.clientY;
    }, { passive: true });
    function tick() {
      curX += (targetX - half - curX) * ease;
      curY += (targetY - half - curY) * ease;
      cursorEl.style.transform = 'translate3d(' + curX + 'px,' + curY + 'px,0)';
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function vnInitGallery() {
    var boxes = Array.from(document.querySelectorAll('#main .vn_gallery_sec .sl_box .box'));
    if (!boxes.length) return;
    var currentIdx = 0;
    var total = boxes.length;
    function applyPositions(idx) {
      boxes.forEach(function (b) {
        b.classList.remove('on', 'prev1', 'prev2', 'prev3', 'prev4', 'next1', 'next2', 'next3');
      });
      var wrap = function (n) { return ((n % total) + total) % total; };
      boxes[wrap(idx)].classList.add('on');
      boxes[wrap(idx - 1)].classList.add('prev1');
      boxes[wrap(idx - 2)].classList.add('prev2');
      boxes[wrap(idx - 3)].classList.add('prev3');
      boxes[wrap(idx - 4)].classList.add('prev4');
      boxes[wrap(idx + 1)].classList.add('next1');
      boxes[wrap(idx + 2)].classList.add('next2');
      boxes[wrap(idx + 3)].classList.add('next3');
    }
    applyPositions(currentIdx);
    setInterval(function () {
      currentIdx = (currentIdx + 1) % total;
      applyPositions(currentIdx);
    }, 3200);
  }

  function vnInitScrollReveals() {
    var targets = document.querySelectorAll('#main .vn_signature_sec, #main .vn_gallery_sec, #main .vn_doctors_sec, #main .vn_triple_sec, .mot, .vernoa-reveal-line');
    if (!targets.length) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('on');
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, { threshold: 0.12 });
    targets.forEach(function (el) { io.observe(el); });

    var subTitle = document.querySelector('#sub .sv_title strong');
    if (subTitle) {
      subTitle.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
      subTitle.style.opacity = '0';
      subTitle.style.transform = 'translateY(14px)';
      requestAnimationFrame(function () {
        subTitle.style.opacity = '1';
        subTitle.style.transform = 'translateY(0)';
      });
    }
  }

  function vnInitBreadcrumbs() {
    document.querySelectorAll('.loc button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var parent = btn.parentElement;
        if (!parent) return;
        document.querySelectorAll('.loc').forEach(function (other) {
          if (other !== parent) other.classList.remove('on');
        });
        parent.classList.toggle('on');
      });
    });
  }

  function vnInitConcernFinder() {
    var items = [
      {
        badge: '01 · LIFTING & ELASTICITY',
        title: '3D 맞춤 초음파·고주파 듀얼 리프팅',
        text: '초음파로 피부 두께와 피하지방 분포를 먼저 측정한 뒤, 볼 패임은 피하고 근막층(SMAS)과 진피에 정교하게 에너지를 배분합니다.',
        img: '/media/derm-clinic-01.png',
        detail: '/clinic/lifting',
        reserve: '/reservation?interest=리프팅·탄력'
      },
      {
        badge: '02 · LOW-IRRITATION PIGMENT',
        title: '듀얼 파장 저자극 색소 토닝',
        text: '멜라닌 세포를 과도하게 자극하지 않는 다중 파장 조합으로 재발이 잦은 기미·잡티를 피부 장벽 손상 없이 안정적으로 완화합니다.',
        img: '/media/derm-clinic-02.png',
        detail: '/clinic/pigment',
        reserve: '/reservation?interest=색소·미백'
      },
      {
        badge: '03 · DERMAL REGENERATION',
        title: '진피 밀도 회복 스킨부스터',
        text: '시술 직전 정품 바이알을 환자 앞에서 개봉하여 얇아진 진피층에 균일하게 주입해 속건조와 잔주름을 근본적으로 개선합니다.',
        img: '/media/derm-clinic-03.png',
        detail: '/clinic/booster',
        reserve: '/reservation?interest=스킨부스터'
      },
      {
        badge: '04 · ACNE, PORE & SCAR',
        title: '마이크로 니들 고주파 + 서브시전',
        text: '과잉 피지선 조절과 흉터 하부 섬유화 유착 박리를 단계별로 결합해 넓은 세로 모공과 패인 여드름 흉터를 정밀하게 복원합니다.',
        img: '/media/derm-clinic-04.png',
        detail: '/clinic/acne-scar',
        reserve: '/reservation?interest=여드름·흉터'
      },
      {
        badge: '05 · VASCULAR & BARRIER CARE',
        title: '혈관 진정 레이저 + 장벽 리페어',
        text: '확장된 미세 혈관에 선택적으로 반응하는 파장과 장벽 재생 케어를 병행해 온도 변화에 쉽게 붉어지는 민감도를 낮춥니다.',
        img: '/media/derm-device-03.png',
        detail: '/clinic/pigment',
        reserve: '/reservation?interest=색소·미백'
      },
      {
        badge: '06 · ONE-DAY GLOW PROTOCOL',
        title: '다운타임 최소화 원데이 광채 케어',
        text: '촬영·결혼식 등 중요한 일정을 1~2주 앞둔 분을 위해 멍·붓기 부담을 최소화한 고보습 물광·진정 케어를 설계합니다.',
        img: '/media/derm-space-01.png',
        detail: '/clinic/booster',
        reserve: '/reservation?interest=스킨부스터'
      }
    ];
    var tags = document.querySelectorAll('.vn-concern-tags .vn-tag');
    if (!tags.length) return;
    tags.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var idx = Number(btn.getAttribute('data-concern') || 0);
        var it = items[idx] || items[0];
        tags.forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');
        var imgEl = document.getElementById('vnConcernImg');
        var badgeEl = document.getElementById('vnConcernBadge');
        var titleEl = document.getElementById('vnConcernTitle');
        var textEl = document.getElementById('vnConcernText');
        var detailEl = document.getElementById('vnConcernDetail');
        var reserveEl = document.getElementById('vnConcernReserve');
        if (imgEl) { imgEl.src = it.img; imgEl.alt = it.title; }
        if (badgeEl) badgeEl.textContent = it.badge;
        if (titleEl) titleEl.textContent = it.title;
        if (textEl) textEl.textContent = it.text;
        if (detailEl) detailEl.setAttribute('href', it.detail);
        if (reserveEl) reserveEl.setAttribute('href', it.reserve);
      });
    });
  }

  function vnBootstrap() {
    vnLoadPartial('#header', '/vernoa/partials/header.html');
    vnLoadPartial('#quick', '/vernoa/partials/quick.html');
    vnLoadPartial('#footer', '/vernoa/partials/footer.html');
    vnLoadPartial('.loc01 ul', '/vernoa/partials/nav-depth1.html');
    var loc2 = document.querySelector('.loc02 ul');
    if (loc2 && loc2.dataset.navPartial) {
      vnLoadPartial('.loc02 ul', loc2.dataset.navPartial);
    }
    vnInitCursor();
    vnInitGallery();
    vnInitScrollReveals();
    vnInitBreadcrumbs();
    vnInitConcernFinder();
  }

  window.__vernoaBootstrap = vnBootstrap;
  vnBootstrap();
})();
