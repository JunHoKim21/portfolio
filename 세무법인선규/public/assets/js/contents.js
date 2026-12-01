

// 사례 하단 세무사 슬라이드 

function comCasesCont() {
    document.querySelectorAll('.com_cases_cont .swiper-container').forEach(function (el) {


        const swiper = new Swiper(el, {
            slidesPerView: 4,
            spaceBetween: 10,
            allowTouchMove: false,
            navigation: {
                nextEl: el.closest('.slide').querySelector('.swiper_btn.next'),
                prevEl: el.closest('.slide').querySelector('.swiper_btn.prev'),
            },
            breakpoints: {
                // 화면의 넓이가 320px 이상일 때
                1024: {
                    slidesPerView: 4,
                },
                0: {
                    slidesPerView: 4,
                    spaceBetween: 5,
                },

            },
            on: {
                init: function () {
                    toggleNav(this);
                },
                resize: function () {
                    toggleNav(this);
                }
            }
        });

    });

    function toggleNav(swiper) {
        const slideLength = swiper.slides.length;
        const perView = swiper.params.slidesPerView;

        if (slideLength <= perView) {
            swiper.el.closest(".slide").querySelectorAll('.swiper_btn').forEach(btn => btn.style.display = 'none');
        } else {

        }
    }
}



// 서브 인트로 field_Sect > list > desc 스크롤 스크립트



function initScrollTabs() {

    const scrollTabs = document.querySelectorAll('.com_field_cont .desc ul');
    if (!scrollTabs.length) return;

    scrollTabs.forEach(scrollTab => {

        let isDown = false;
        let isDragging = false;
        let startX = 0;
        let startScrollLeft = 0;
        const DRAG_THRESHOLD = 5;

        const checkScroll = () => {

            if (scrollTab.scrollWidth > scrollTab.clientWidth) {
                scrollTab.closest(".desc").classList.add('scroll');
            } else {
                scrollTab.closest(".desc").classList.remove('scroll');
            }

            checkEdge();
        };

        const checkEdge = () => {

            const scrollLeft = scrollTab.scrollLeft;
            const maxScroll = scrollTab.scrollWidth - scrollTab.clientWidth;

            // left
            if (scrollLeft <= 0) {
                scrollTab.closest(".desc").classList.add('left');
            } else {
                scrollTab.closest(".desc").classList.remove('left');
            }

            // right
            if (scrollLeft >= maxScroll - 1) {
                scrollTab.closest(".desc").classList.add('right');
            } else {
                scrollTab.closest(".desc").classList.remove('right');
            }
        };

        checkScroll();

        scrollTab.addEventListener('mousedown', (e) => {
            isDown = true;
            isDragging = false;
            startX = e.pageX;
            startScrollLeft = scrollTab.scrollLeft;
            e.preventDefault();
        });

        document.addEventListener('mouseup', () => {
            isDown = false;
        });

        document.addEventListener('mousemove', (e) => {
            if (!isDown) return;

            const delta = e.pageX - startX;

            if (Math.abs(delta) > DRAG_THRESHOLD) {
                isDragging = true;
                scrollTab.scrollLeft = startScrollLeft - delta;
            }
        });

        scrollTab.addEventListener('scroll', checkEdge);

        scrollTab.querySelectorAll('a').forEach(a => {
            a.addEventListener('click', (e) => {
                if (isDragging) {
                    e.preventDefault();
                    e.stopPropagation();
                }
            });
        });

        window.addEventListener('resize', checkScroll);

    });

}


function initCriminalCaseSect() {
    const criminalSections = document.querySelectorAll('.criminal_case_sect');
    if (!criminalSections.length) return;

    const observerThreshold = window.innerWidth <= 768 ? 0.1 : 0.5;
    criminalSections.forEach((section) => {
        const criminalCaseItems = section.querySelectorAll('.cont_box .cont');
        let criminalCaseIndex = 0;
        let criminalCaseInterval = null;
        let criminalCaseCompleted = false;

        const resetCriminalCaseSect = () => {
            section.classList.remove('active');
            criminalCaseItems.forEach((item) => item.classList.remove('active'));
            clearInterval(criminalCaseInterval);
            criminalCaseInterval = null;
            criminalCaseIndex = 0;
            criminalCaseCompleted = false;
        };

        const startCriminalCaseSect = () => {
            if (!criminalCaseItems.length || criminalCaseInterval || criminalCaseCompleted) {
                return;
            }

            section.classList.add('active');
            criminalCaseItems[criminalCaseIndex].classList.add('active');

            if (criminalCaseItems.length === 1) {
                criminalCaseCompleted = true;
                return;
            }

            criminalCaseInterval = setInterval(() => {
                criminalCaseIndex += 1;

                if (criminalCaseIndex >= criminalCaseItems.length) {
                    criminalCaseCompleted = true;
                    clearInterval(criminalCaseInterval);
                    criminalCaseInterval = null;
                    return;
                }

                criminalCaseItems[criminalCaseIndex].classList.add('active');
            }, 2000);
        };

        const criminalObs = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.intersectionRatio >= observerThreshold) {
                    startCriminalCaseSect();
                } else if (entry.intersectionRatio === 0) {
                    resetCriminalCaseSect();
                }
            });
        }, { threshold: [0, observerThreshold] });

        criminalObs.observe(section);
    });
}


// 서브 인트로 issue_sect 스와이퍼 




function comIssueSwiper() {

    var issueSwiper = new Swiper('.issue_sect .swiper-container', {
        spaceBetween: 30,
        speed: 1000,
        loop: true,
        loopAdditionalSlides: 1,
        nested: true, // 🔥 핵심
        slidesPerView: 3,
        pagination: {
            el: ".issue_sect .swiper-pagination",
            type: "progressbar",
        },
        on: {
            init: function () {
                comIssueSlideCount(this);
            },
            slideChange: function () {
                comIssueSlideCount(this);
            },
            resize: function () {
                comIssueSlideCount(this);
            },
            breakpoint: function () {
                comIssueSlideCount(this);
            }
        },
        breakpoints: {
            // 화면의 넓이가 320px 이상일 때
            1240: {
                slidesPerView: 3,
                spaceBetween: 30
            },
            600: {
                slidesPerView: 2,
                spaceBetween: 20
            },
            0: {
                slidesPerView: 1.1,
                spaceBetween: 15
            },
        }
    });

    $('.com_field_cont .desc ul').on('touchstart', function () {
        issueSwiper.allowTouchMove = false;
    });

    $('.com_field_cont .desc ul').on('touchend', function () {
        issueSwiper.allowTouchMove = true;
    });

}

function comIssueSlideCount(swiper) {

    const totalSlides = swiper.$wrapperEl[0]
        .querySelectorAll('.swiper-slide:not(.swiper-slide-duplicate)').length;

    const perView = swiper.params.slidesPerView === 'auto'
        ? swiper.slidesPerViewDynamic()
        : swiper.params.slidesPerView;

    console.log('totalSlides', totalSlides <= perView)


    if (totalSlides <= perView) {

        // pagination 숨김
        $('.issue_sect .slide .com_swiper_paging').addClass('none');

        if (totalSlides < perView) {
            $('.issue_sect .slide').addClass('center');
        }

        // 터치 막기
        swiper.allowTouchMove = false;

        // loop 제거
        if (swiper.params.loop) {
            swiper.loopDestroy();
            swiper.params.loop = false;
        }

    } else {

        $('.issue_sect .slide .com_swiper_paging').removeClass('none');
        $('.issue_sect .slide').removeClass('center');

        swiper.allowTouchMove = true;

        if (!swiper.params.loop) {
            swiper.params.loop = true;
            swiper.loopCreate();
        }
    }

    swiper.update();
}




function comCaseSwiper() {



    var comCaseSwiper = new Swiper('.com_case_sect .list_swiper', {
        spaceBetween: 30,
        speed: 1000,
        loop: true,
        loopAdditionalSlides: 1,
        slidesPerView: "auto",

        navigation: {
            nextEl: '.com_case_sect .swiper_controls .swiper_next',
            prevEl: '.com_case_sect .swiper_controls .swiper_prev'
        },

        pagination: {
            el: '.com_case_sect .pagination',
            type: "progressbar"
        },
        on: {
            init: function () {
                comCaseSlideCount(this);
            },
            slideChange: function () {
                comCaseSlideCount(this);
            },

        },
        breakpoints: {
            1024: {
                slidesPerView: 3,
                spaceBetween: 20
            },
            600: {
                slidesPerView: 2,
                spaceBetween: 20
            },
            0: {
                slidesPerView: 1.1,
                spaceBetween: 15
            },
        }

    });


    const media = window.matchMedia('(min-width: 768px)');
    media.addEventListener('change', function () {
        comCaseSlideCount(businessContSwiper);
    });

}

function comCaseSlideCount(swiper) {
    var currentPath = window.location.pathname.replace(/\/$/, '');
    var showCaseCount =
        currentPath === '/practice-areas/construction-realestate' ||
        currentPath === '/construction-realestate' ||
        currentPath.indexOf('/practice-areas/construction-realestate/') === 0 ||
        currentPath.indexOf('/construction-realestate/') === 0;


    // 실제 슬라이드 개수 (loop duplicate 제외)
    const totalSlides = swiper.$wrapperEl[0]
        .querySelectorAll('.item.swiper-slide:not(.swiper-slide-duplicate)').length;

    // 현재 번호
    const currentPage = swiper.realIndex + 1;

    if (showCaseCount) {
        $('.com_case_sect .total').text(totalSlides);
        $('.com_case_sect .current').text(currentPage);
    }


    const perView = swiper.params.slidesPerView === 'auto'
        ? swiper.slidesPerViewDynamic()
        : swiper.params.slidesPerView;


    if (totalSlides < perView) {



        // 터치 막기
        

        if(totalSlides == 1) {
            $('.com_case_sect .swiper_controls ').addClass('none');
            swiper.allowTouchMove = false;
            // loop 제거
            if (swiper.params.loop) {
                swiper.loopDestroy();
                swiper.params.loop = false;
            }
        }



    } else {

        $('.com_case_sect .swiper_controls ').removeClass('none');

        swiper.allowTouchMove = true;

        if (!swiper.params.loop) {
            swiper.params.loop = true;
            swiper.loopCreate();
        }
    }

    swiper.update();

}



function qnaList() {


    // 이벤트 위임은 한 번만 바인딩
    $(document).on('click', '.com_qna_sect .qna_list .que', function () {
        const $question = $(this);
        const $row = $question.closest('.row');
        const $answer = $question.next('.answer');
        const isActive = $row.hasClass('active');

        $('.com_qna_sect .qna_list .row').not($row).removeClass('active').find('.que').removeClass('active');
        $('.com_qna_sect .qna_list .row').not($row).find('.answer').slideUp(300).removeClass('show');

        if (isActive) {
            $row.removeClass('active');
            $question.removeClass('active');
            $answer.stop(true, true).slideUp(300).removeClass('show');
        } else {
            $row.addClass('active');
            $question.addClass('active');
            $answer.stop(true, true).slideDown(300).addClass('show');
        }
    });

    const qnaSect = document.querySelector('.com_qna_sect');

    if (!qnaSect) {
        return;
    }

    const qnaList = qnaSect.querySelector('.qna_list');
    const btnBox = qnaSect.querySelector('.qna_cont .btn_box');
    const btn = btnBox ? btnBox.querySelector('.com_cont_view_btn') : null;

    if (btn && qnaList) {
        btn.addEventListener('click', function () {
            const isOpen = qnaList.classList.contains('on');
            const textNode = Array.from(btn.childNodes).find(function (node) {
                return node.nodeType === Node.TEXT_NODE;
            });

            if (isOpen) {
                qnaList.classList.remove('on');
                btnBox.classList.remove('up');

                if (textNode) {
                    textNode.nodeValue = '더보기 ';
                }
            } else {
                qnaList.classList.add('on');
                btnBox.classList.add('up');

                if (textNode) {
                    textNode.nodeValue = '닫기 ';
                }
            }
        });
    }

}



function comPressSwiper() {
    var currentPath = window.location.pathname.replace(/\/$/, '');
    var isConstructionRealestatePage = currentPath === '/practice-areas/construction-realestate' || currentPath === '/construction-realestate';
    var issueSwiper = new Swiper('.press_sect .swiper-container', {
        spaceBetween: 30,
        speed: 1000,
        loop: !isConstructionRealestatePage,
        loopAdditionalSlides: isConstructionRealestatePage ? 0 : 1,
        slidesPerView: 4,
        navigation: { nextEl: '.press_sect .slide .swiper_next', prevEl: '.press_sect .slide .swiper_prev', },
        pagination: {
            el: '.press_sect .swiper-pagination',
            type: "progressbar",
        },
        on: {
            init: function () {
                comPressSlideCount(this);
            },
            slideChange: function () {
                comPressSlideCount(this);
            },
            resize: function () {
                comPressSlideCount(this);
            },
            breakpoint: function () {
                comPressSlideCount(this);
            }
        },
        breakpoints: {
            1240: {
                slidesPerView: 4,
                spaceBetween: 30
            },
            768: {
                slidesPerView: 3,
                spaceBetween: 20
            },
            600: {
                slidesPerView: 2,
                spaceBetween: 15
            },
            0: {
                slidesPerView: 1.3,
                spaceBetween: 15
            },
        }
    });
}


function comPressSlideCount(swiper) {
    var currentPath = window.location.pathname.replace(/\/$/, '');
    var isConstructionRealestatePage = currentPath === '/practice-areas/construction-realestate' || currentPath === '/construction-realestate';

    const totalSlides = swiper.$wrapperEl[0]
        .querySelectorAll('.swiper-slide:not(.swiper-slide-duplicate)').length;

    const perView = swiper.params.slidesPerView === 'auto'
        ? swiper.slidesPerViewDynamic()
        : swiper.params.slidesPerView;

    if (isConstructionRealestatePage) {
        const totalPage = Math.max(
            1,
            Math.ceil(totalSlides - perView + 1)
        );

        const currentPage = Math.min(totalPage, swiper.realIndex + 1);

        $('.press_sect .total').text(totalSlides); /* totalPage */
        $('.press_sect .current').text(currentPage);
    }

    if (totalSlides <= perView) {

        // pagination 숨김
        $('.press_sect .slide .swiper_controls').addClass('none');
        $('.press_sect .slide').addClass('center');

        // 터치 막기
        swiper.allowTouchMove = false;

        // construction-realestate 페이지만 loop 제거
        if (isConstructionRealestatePage && swiper.params.loop) {
            swiper.loopDestroy();
            swiper.params.loop = false;
        }

    } else {

        $('.press_sect .slide .swiper_controls').removeClass('none');
        $('.press_sect .slide').removeClass('center');

        swiper.allowTouchMove = true;

        // if (!swiper.params.loop) {
        //     swiper.params.loop = true;
        //     swiper.loopCreate();
        // }
    }

    swiper.update();
}


function certSwiper() {
    var certSwiper = new Swiper('.sub_intro_page .cert_sect .swiper-container', {
        spaceBetween: 30,
        speed: 1000,
        loop: true,
        loopAdditionalSlides: 2,
        slidesPerView: 2,
        pagination: {
            el: '.sub_intro_page .cert_sect .swiper-pagination',
            type: "progressbar",
        },
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
       },
        on: {
            init: function () {
                certSlideCount(this);
            },
            resize: function () {
                certSlideCount(this);
            },
            breakpoint: function () {
                certSlideCount(this);
            }
        },
        breakpoints: {
            1025: {
                slidesPerView: 2,
                spaceBetween: 30
            },
            601: {
                slidesPerView: 3,
                spaceBetween: 20
            },
            0: {
                slidesPerView: 2,
                spaceBetween: 15
            },
        }
    })


    // $('.cert_sect .more_btn').on('click', function () {
    //     const $btn = $(this);
    //     const $moreCont = $btn.siblings('.more_cont');

    //     $moreCont.stop(true, true).slideToggle(300, function () {
    //         const isOpen = $moreCont.is(':visible');
    //         $btn.toggleClass('on', isOpen);
    //         $btn.text(isOpen ? '닫기' : '상세히 보기');
    //     });
    // });
}

function certSlideCount(swiper) {
    const totalSlides = swiper.$wrapperEl[0]
        .querySelectorAll('.swiper-slide:not(.swiper-slide-duplicate)').length;
    const windowWidth = window.innerWidth;
    const isTabletRange = windowWidth >= 601 && windowWidth <= 1024;

    if (isTabletRange && totalSlides <= 2) {
        swiper.params.slidesPerView = 2.5;
    } else if (windowWidth >= 1025) {
        swiper.params.slidesPerView = 2;
    } else if (windowWidth >= 601) {
        swiper.params.slidesPerView = 3;
    } else {
        swiper.params.slidesPerView = 2;
    }

    if (totalSlides <= 2) {
        swiper.allowTouchMove = false;
        swiper.params.simulateTouch = false;

        if (swiper.params.loop) {
            swiper.loopDestroy();
            swiper.params.loop = false;
        }
    } else {
        swiper.allowTouchMove = true;
        swiper.params.simulateTouch = true;

        if (!swiper.params.loop) {
            swiper.params.loop = true;
            swiper.loopCreate();
        }
    }

    swiper.update();
}



function winningCaseSwiper() {

    var winningCaseSwiper = new Swiper('.winning_case_sect .swiper-container', {
        spaceBetween: 30,
        speed: 1000,
        loop: true,
        loopAdditionalSlides: 5,
        slidesPerView: 5,
        navigation: {
            nextEl: '.winning_case_sect .swiper_next',
            prevEl: '.winning_case_sect .swiper_prev'
        },
        pagination: {
            el: '.winning_case_sect .pagination',
            type: "progressbar"
        },

        on: {
            init: function () {
                winningCaseSlideCount(this);
            },
            slideChange: function () {
                winningCaseSlideCount(this);
            },
            resize: function () {
                winningCaseSlideCount(this);
            }
        },

        breakpoints: {
            768: {
                slidesPerView: 3,
                spaceBetween: 20
            },
            600: {
                slidesPerView: 3,
                spaceBetween: 15
            },
            0: {
                slidesPerView: 2,
                spaceBetween: 15
            },
        }


    });

}

function winningCaseSlideCount(swiper) {

    // 실제 슬라이드 개수 (loop duplicate 제외)
    const totalSlides = swiper.$wrapperEl[0]
        .querySelectorAll('.swiper-slide:not(.swiper-slide-duplicate)').length;

    // 현재 번호
    const currentPage = swiper.realIndex + 1;

    $('.winning_case_sect .total').text(totalSlides);
    $('.winning_case_sect .current').text(currentPage);


    const perView = swiper.params.slidesPerView === 'auto'
        ? swiper.slidesPerViewDynamic()
        : swiper.params.slidesPerView;


    if (totalSlides <= perView) {

        // pagination 숨김
        $('.winning_case_sect .swiper_controls ').addClass('none');

        // 터치 막기
        swiper.allowTouchMove = false;

        // loop 제거
        if (swiper.params.loop) {
            swiper.loopDestroy();
            swiper.params.loop = false;
        }

    } else {

        $('.winning_case_sect .swiper_controls ').removeClass('none');

        swiper.allowTouchMove = true;

        if (!swiper.params.loop) {
            swiper.params.loop = true;
            swiper.loopCreate();
        }
    }

    swiper.update();




}



function responseStrategySlide() {

    var responseStrategySwiper = new Swiper('.response_strategy_sect .swiper-container', {
        effect: "fade",
        fadeEffect: { crossFade: true },
        speed: 750,
        loop: true,
        loopAdditionalSlides: 5,
        pagination: {
            el: '.response_strategy_sect .swiper-pagination',
            type: "progressbar"
        },
        navigation: {
            nextEl: '.response_strategy_sect .swiper_next',
            prevEl: '.response_strategy_sect .swiper_prev'
        },
        on: {
            init: function () {
                responseStrategySlideCheck(this);
            },
            resize: function () {
                responseStrategySlideCheck(this);
            }
        }
    })


}


function responseStrategySlideCheck(swiper) {

    const totalSlides = swiper.$wrapperEl[0]
        .querySelectorAll('.swiper-slide:not(.swiper-slide-duplicate)').length;

    const perView = swiper.params.slidesPerView === 'auto'
        ? swiper.slidesPerViewDynamic()
        : swiper.params.slidesPerView;

    if (totalSlides <= perView) {

        // pagination 숨김
        $('.response_strategy_sect  .com_swiper_paging').addClass('none');
        $('.response_strategy_sect .swiper_next, .response_strategy_sect .swiper_prev').addClass('none');

        // 터치 막기
        swiper.allowTouchMove = false;

        // loop 제거
        if (swiper.params.loop) {
            swiper.loopDestroy();
            swiper.params.loop = false;
        }

    } else {

        $('.response_strategy_sect .com_swiper_paging').removeClass('none');
        $('.response_strategy_sect .swiper_next, .response_strategy_sect .swiper_prev').removeClass('none');

        swiper.allowTouchMove = true;

        if (!swiper.params.loop) {
            swiper.params.loop = true;
            swiper.loopCreate();
        }
    }

    swiper.update();
}





function troubleAccList() {

    // 이벤트 위임은 한 번만 바인딩
    $(document).on('click', '.trouble_acc_sect .list .que', function () {
        const $question = $(this);
        const $row = $question.closest('.row');
        const $answer = $question.next('.answer');
        const isActive = $row.hasClass('active');

        $('.trouble_acc_sect .list .row').not($row).removeClass('active').find('.que').removeClass('active');
        $('.trouble_acc_sect .list .row').not($row).find('.answer').slideUp(300).removeClass('show');

        if (isActive) {
            $row.removeClass('active');
            $question.removeClass('active');
            $answer.stop(true, true).slideUp(300).removeClass('show');
        } else {
            $row.addClass('active');
            $question.addClass('active');
            $answer.stop(true, true).slideDown(300).addClass('show');
        }
    });

}

function memberCheck() {

    const members = document.querySelectorAll('.member_sect .member');
    const memberCount = members.length;

    const btnBox = document.querySelector('.sub_intro_page .member_sect .member_cont_box .btn_box');
    const btn = document.querySelector('.sub_intro_page .member_sect .member_cont_box .btn_box .com_cont_view_btn');
    const memberCont = document.querySelector('.sub_intro_page .member_sect .member_cont');

    if (memberCount > 2 && btnBox) {
        btnBox.classList.add('on');
    }

    if (btn) {
        btn.addEventListener('click', function () {

            if (memberCont.classList.contains('on')) {
                memberCont.classList.remove('on');
                btnBox.classList.remove('up');
                btn.childNodes[0].nodeValue = '더보기 ';
            } else {
                memberCont.classList.add('on');
                btnBox.classList.add('up');
                btn.childNodes[0].nodeValue = '닫기 ';
            }

        });
    }

}


function awardSect() {
    function centerAwardActive(swiper) {
        if (!swiper || swiper.destroyed) {
            return;
        }

        requestAnimationFrame(function () {
            swiper.update();
            swiper.loopFix();

            if (swiper.params.loop && typeof swiper.slideToLoop === 'function') {
                swiper.slideToLoop(swiper.realIndex, 0, false);
            } else {
                swiper.slideTo(swiper.activeIndex, 0, false);
            }
        });
    }

    var awardSwiper = new Swiper('.award_sect .swiper-container', {
        slidesPerView: "auto",
        spaceBetween: 20,
        loop: true,
        centeredSlides: true,
        resizeObserver: false,        // ResizeObserver로 인한 크기 재계산 비활성화
        updateOnWindowResize: false,  // window resize 이벤트로 인한 업데이트 비활성화
        on: {
            init: function () {
                const swiper = this;
                setTimeout(function () {
                    centerAwardActive(swiper);
                    swiper.autoplay.start();
                }, 50);
            },

            slideChangeTransitionStart: function () {
                $('.swiper-slide').addClass('changing').removeClass('changed');
            },
            slideChangeTransitionEnd: function () {
                $('.swiper-slide').removeClass('changing').addClass('changed');
                centerAwardActive(this);
            },
            breakpoint: function () {
                centerAwardActive(this);
            },


        },
        breakpoints: {
            768: {
                spaceBetween: 20,
            },
            0: {
                spaceBetween: 15
            },
        }

    })

    let awardResizeTimer;
    $(window).off('resize.awardSect orientationchange.awardSect').on('resize.awardSect orientationchange.awardSect', function () {
        clearTimeout(awardResizeTimer);
        awardResizeTimer = setTimeout(function () {
            centerAwardActive(awardSwiper);
        }, 120);
    });

}


function brandingSect() {



}

// 건설부동산, 이혼가사_하위 한눈에보기 모달
function initConstructionIcoStepModal() {
    var hasIcoStepSect = document.querySelector('.practice_area_page .ico_step_sect');

    if (!hasIcoStepSect) {
        return;
    }

    var stepCards = document.querySelectorAll('.practice_area_page .ico_step_sect .cont_box .cont');

    stepCards.forEach(function (card) {
        if (card.querySelector('.more_btn, .modal_more_btn')) {
            return;
        }

        var titleEl = card.querySelector('.tit_box .tit');
        var textEl = card.querySelector('.txt');
        var iconEl = card.querySelector('.ico');

        if (!titleEl || !textEl || !iconEl) {
            return;
        }

        function openStepModal() {
            if (window.innerWidth > 768) {
                return;
            }

            var textClone = textEl.cloneNode(true);

            Array.prototype.forEach.call(textClone.querySelectorAll('br'), function (br) {
                br.replaceWith('\n');
            });

            var title = titleEl.textContent.trim();
            var text = textClone.textContent.replace(/\s+\n/g, '\n').replace(/\n\s+/g, '\n').trim();
            var icon = iconEl.innerHTML.trim();

            openModal('icoStep', 'title=' + encodeURIComponent(title) + '&txt=' + encodeURIComponent(text) + '&icon=' + encodeURIComponent(icon));
        }

        card.addEventListener('click', openStepModal);

        var moreButton = document.createElement('button');
        moreButton.type = 'button';
        moreButton.className = 'modal_more_btn com_more_btn wh phone_only flex';
        moreButton.textContent = '상세히 보기';
        moreButton.addEventListener('click', function (event) {
            event.stopPropagation();
            openStepModal();
        });

        card.appendChild(moreButton);
    });
}

function initGridMoFieldModal() {
    var fieldCards = document.querySelectorAll('.sub_intro_page .field_sect .cont_box.grid_mo .com_field_cont.no_link');

    if (!fieldCards.length) {
        return;
    }

    fieldCards.forEach(function (card) {
        if (card.dataset.fieldModalBound === 'Y') {
            return;
        }

        card.dataset.fieldModalBound = 'Y';

        card.addEventListener('click', function (event) {
            event.preventDefault();

            if (window.innerWidth > 768) {
                return;
            }

            var iconBoxEl = card.querySelector('.ico_box');
            var titleEl = card.querySelector('.tit');
            var descEl = card.querySelector('.desc');
            var textEl = card.querySelector('.txt');
            var dotListEl = card.querySelector('.dot_list');

            if (!titleEl) {
                return;
            }

            var icon = iconBoxEl ? iconBoxEl.innerHTML.trim() : '';
            var title = titleEl.textContent.trim();
            var desc = descEl ? descEl.innerHTML.trim() : '';
            var text = textEl ? textEl.innerHTML.trim() : '';
            var dotList = dotListEl ? dotListEl.innerHTML.trim() : '';

            openModal(
                'fieldDetail',
                'icon=' + encodeURIComponent(icon) +
                '&title=' + encodeURIComponent(title) +
                '&desc=' + encodeURIComponent(desc) +
                '&txt=' + encodeURIComponent(text) +
                '&dotList=' + encodeURIComponent(dotList)
            );
        });
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initConstructionIcoStepModal);
    document.addEventListener('DOMContentLoaded', initGridMoFieldModal);
} else {
    initConstructionIcoStepModal();
    initGridMoFieldModal();
}
