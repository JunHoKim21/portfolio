let lenis;
let lenisRafId;



{/* <a href="/practice-areas/financial-corporate-law/financial-dispute"><span>금융분쟁</span></a>
<a href="/practice-areas/financial-corporate-law/financial-crime"><span>금융범죄</span></a>
<a href="/practice-areas/financial-corporate-law/fintech-venture"><span>핀테크·벤처기업</span></a>
<a href="/practice-areas/financial-corporate-law/corporate-law"><span>기업법무</span></a>
<a href="/practice-areas/financial-corporate-law/restructuring"><span>기업구조조정</span></a>
<a href="/practice-areas/financial-corporate-law/corporate-crime"><span>기업·단체 내 범죄</span></a>
<a href="/practice-areas/financial-corporate-law/financial-interpretation"><span>금융유권 해석</span></a> */}


// Lenis 초기화 함수
function initLenis() {

    if (!lenis && window.innerWidth > 1240) {
        lenis = new Lenis({
            duration: 1.0,
            infinite: false,
            gestureOrientation: "vertical",
            normalizeWheel: false,
            smoothTouch: true,

        });

        function raf(time) {
            lenis.raf(time);
            lenisRafId = requestAnimationFrame(raf);
        }

        lenisRafId = requestAnimationFrame(raf);

        // addScrollEventListeners();
    }
}

// Lenis 제거 함수
function destroyLenis() {

    if (lenis) {
        cancelAnimationFrame(lenisRafId);
        lenis.destroy();
        lenis = null;
        lenisRafId = null;

        // removeScrollEventListeners();
    }
}

// lenis.stop();

initLenis();


// 초기 설정


// 리사이즈 시 Lenis 활성화/비활성화
window.addEventListener("resize", () => {
    if (window.innerWidth > 1240) {
        initLenis(); // PC 화면에서는 Lenis 초기화
    } else {
        destroyLenis(); // 모바일 화면에서는 Lenis 비활성화
    }
});






$(document).ready(function () {



    $("select").niceSelect();
    $('.nice-select .list').attr('data-lenis-prevent', '');


    $('textarea').on('input', function () {
        const el = this;
        // 내부 스크롤 발생 여부 체크
        if (el.scrollHeight > el.clientHeight) {
            $(el).attr('data-lenis-prevent', '');
        } else {
            $(el).removeAttr('data-lenis-prevent');
        }
    });








    // 케이스 콘텐츠 하단 세무사 슬라이드 






    const $viewTopShare = $(".view_top .share_box > .btn");
    const $viewTop$shareBox = $(".view_top .share_box");

    // 상태 정리 (PC로 넘어갈 때)
    function updateShareBtn() {
        if (window.innerWidth > 1240) {
            $viewTopShare.removeClass("on");
        }
    }

    // 버튼 클릭 (1240 이하만)
    $viewTopShare.on("click", function (e) {
        if (window.innerWidth > 1240) return;
        e.stopPropagation(); // ✅ 바깥 클릭 이벤트 방지
        $(this).toggleClass("on");
    });

    // 바깥 클릭 시 닫기
    $(document).on("click", function (e) {
        if (window.innerWidth > 1240) return;

        // share_box 내부 클릭이면 무시
        if ($(e.target).closest($viewTop$shareBox).length) return;

        $viewTopShare.removeClass("on");
    });

    // 리사이즈
    $(window).on("resize", function () {
        updateShareBtn();
    });

    // 최초 1회
    updateShareBtn();


    //브라우저 스크롤 크기 감지
    var scrollingElement = document.scrollingElement;
    var scrollWidth = window.innerWidth - scrollingElement.clientWidth;
    var root = document.querySelector(':root');
    let styles = getComputedStyle(root);
    styles.getPropertyValue('--scroll-width');
    root.style.setProperty('--scroll-width', scrollWidth + 'px');

    // Form
    // placeholder
    if ($('.form_box .inp input').length) {
        $('.form_box .inp input, .form_box textarea').on('input blur', function () {
            const $input = $(this);
            const hasValue = $input.val().trim() !== '';
            const $placeholder = $input.next('.placeholder');

            if (hasValue) {
                $placeholder.css('opacity', 0);
            } else if (!$input.is(':focus')) {
                $placeholder.css('opacity', 1);
            }
        });
    }

    // Select Form placeholder
    $(document).on('click', '.form_box .nice-select .option:not(.disabled)', function () {
        const $niceSelect = $(this).closest('.nice-select');
        const selectedText = $(this).text().trim();
        if (selectedText && selectedText !== '선택') {
            $niceSelect.find('.current').css('opacity', 1);
        } else {
            $niceSelect.find('.current').css('opacity', 0);
        }
    });
    $('.form_box select').on('change', function () {
        const $wrap = $(this).closest('.select');
        if ($(this).val()) {
            $wrap.find('.placeholder').css('opacity', 0);
        } else {
            $wrap.find('.placeholder').css('opacity', 1);
        }
    });

    $('.sub_nav button').on('click', function () {
        $('.sub_nav button').not($(this)).removeClass('open')
        $(this).toggleClass('open')
    })

    $(".over_modal").click(function (e) {
        var target = e.target;
        if ($(target).hasClass("scroll_box") || $(target).hasClass("over_modal")) {
            overModalClose();
            if (lenis) lenis.start();
        }
    });

    $(".modal").click(function (e) {
        var target = e.target;
        if ($(target).hasClass("scroll_box") || $(target).hasClass("modal")) {
            modalClose();
            if (lenis) lenis.start();
        }
    });

    const options = {
        root: null, // 뷰포트를 기준으로 감시
        threshold: 0.1 // 비디오의 10%가 보이기 시작할 때 실행
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const video = entry.target;
            if (entry.isIntersecting) {
                video.play().catch(() => { /* 자동재생 정책 대응 */ });
            } else {
                video.pause();
            }
        });
    }, options);

    // 모든 비디오 태그에 감시자 등록
    document.querySelectorAll('video').forEach(video => {
        if (video.closest('.main .visual_sect .bg')) return;
        observer.observe(video);
    });

    /**
     * 화면에 비디오 태그가 보이기 시작할 때 자동 재생 END ************************************************************
     */

    // input ios 자동 zoom 방지
    const viewport = document.querySelector('meta[name="viewport"]');
    const originalContent = viewport.getAttribute('content');
    const lockContent =
        'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no';

    function lockZoom() {
        viewport.setAttribute('content', lockContent);
    }

    function unlockZoom() {
        viewport.setAttribute('content', originalContent);
    }

    // 1) 기존: no-zoom-input 포커스/블러
    const noZoomInputs = document.querySelectorAll('.no-zoom-input');
    noZoomInputs.forEach((input) => {
        input.addEventListener('focus', lockZoom);
        input.addEventListener('blur', unlockZoom);
    });



    const processObs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            const target = entry.target;
            const conts = target.querySelectorAll('.right_cont .cont');

            if (entry.isIntersecting) {
                target.classList.add("active");
                let idx = 0;

                if (target.processInterval || target.processCompleted) return; // 중복 방지

                function changeActive() {
                    conts[idx].classList.add('active');
                    idx++;
                    if (idx >= conts.length) {
                        clearInterval(target.processInterval);
                        target.processInterval = null;
                        target.processCompleted = true;
                    }
                }

                changeActive(); // ⭐ 처음 바로 실행

                if (!target.processCompleted) {
                    target.processInterval = setInterval(changeActive, 2000);
                }
            } else {
                target.classList.remove("active");
                conts.forEach(el => el.classList.remove('active'));

                if (target.processInterval) {
                    clearInterval(target.processInterval);
                    target.processInterval = null;
                }

                target.processCompleted = false;
            }
        });
    }, { threshold: 0.3 });

    document.querySelectorAll(".process_sect").forEach((item) => {
        processObs.observe(item);
    });


});


// ==observer==
window.ComContObserver = function (selector, num, type, moNum, slide) {

    if (window.innerWidth < 768) {
        if (moNum) num = moNum
    }


    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            const target = entry.target;

            if (entry.isIntersecting) {
                target.classList.add("active");
                if (slide?.autoplay?.start) slide.autoplay.start();
            } else if (type) {
                target.classList.remove("active");
            }
        });
    }, { threshold: num });

    document.querySelectorAll(selector).forEach((item) => observer.observe(item));
};

function initPracticePointSect() {
    const pointSections = document.querySelectorAll('.practice_area_page .point_sect');
    if (!pointSections.length) return;

    const observerThreshold = window.innerWidth < 768 ? 0.1 : 0.2;

    pointSections.forEach((section) => {
        const pointItems = Array.from(section.querySelectorAll('.cont_box .cont'));
        const activeOrder = pointItems.length === 4 ? [0, 1, 3, 2] : pointItems.map((_, index) => index);
        let pointOrderIndex = 0;
        let pointInterval = null;
        let pointCompleted = false;

        const resetPointSect = () => {
            section.classList.remove('active');
            pointItems.forEach((item) => item.classList.remove('active'));
            clearInterval(pointInterval);
            pointInterval = null;
            pointOrderIndex = 0;
            pointCompleted = false;
        };

        const startPointSect = () => {
            if (!pointItems.length || pointInterval || pointCompleted) {
                return;
            }

            section.classList.add('active');
            pointItems[activeOrder[pointOrderIndex]].classList.add('active');

            if (activeOrder.length === 1) {
                pointCompleted = true;
                return;
            }

            pointInterval = setInterval(() => {
                pointOrderIndex += 1;

                if (pointOrderIndex >= activeOrder.length) {
                    pointCompleted = true;
                    clearInterval(pointInterval);
                    pointInterval = null;
                    return;
                }

                pointItems[activeOrder[pointOrderIndex]].classList.add('active');
            }, 1500);
        };

        const pointObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    startPointSect();
                } else {
                    resetPointSect();
                }
            });
        }, { threshold: observerThreshold });

        pointObserver.observe(section);
    });
}

initPracticePointSect();



// 더보기 리스트
if (document.querySelector(".com_check_box")) {
    document.querySelectorAll(".com_check_box").forEach(function (box) {
        var list = box.querySelector(".com_check_list");
        var moreWrap = box.querySelector(".more_btn");
        var btn = box.querySelector(".more_btn .btn");

        var items = list.querySelectorAll(".item");
        var toggleText = btn.querySelector(".txt");
        var hasMore = items.length > 6;

        // 초기화
        list.classList.remove("open");
        list.classList.remove("has_more");
        moreWrap.classList.remove("active");
        if (toggleText) toggleText.textContent = "더보기";

        if (!hasMore) return;

        moreWrap.classList.add("active");
        list.classList.add("has_more");

        btn.addEventListener("click", function () {
            var isOpen = list.classList.toggle("open");
            if (toggleText) toggleText.textContent = isOpen ? "접기" : "더보기";
        });
    });
}

const limit = 8; // 여기 숫자만 바꾸면 됨

document.querySelectorAll('.keyword_form').forEach(form => {

    const keyword = form.querySelector('.keyword');
    if (!keyword) return;

    const btns = keyword.querySelectorAll('.btn');

    if (btns.length > limit) {

        btns.forEach((btn, i) => {
            if (i >= limit) btn.classList.add('none');
        });

        const moreBtn = document.createElement('button');
        moreBtn.type = 'button';
        moreBtn.className = 'btn_more';

        moreBtn.innerHTML = `
<svg width="42" height="40" viewBox="0 0 42 40" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect x="0.5" y="0.5" width="41" height="39" rx="19.5" stroke="#CFCFCF"/>
<path d="M21.8574 19.1426H27V20.8564H21.8574V26H20.1436V20.8564H15V19.1426H20.1436V14H21.8574V19.1426Z" fill="#1C1C1C"/>
</svg>
        `;

        btns[limit - 1].after(moreBtn);

        moreBtn.addEventListener('click', function () {
            keyword.querySelectorAll('.btn.none').forEach(btn => {
                btn.classList.remove('none');
            });
            this.remove();
        });

    }

});
