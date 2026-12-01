(function () {
  document.addEventListener("DOMContentLoaded", function () {
    var lnbSelects = document.querySelectorAll(".sub_visual .lnb select");
    lnbSelects.forEach(function (sel) {
      sel.addEventListener("change", function () {
        if (sel.value) window.location.href = sel.value;
      });
    });
    if (window.jQuery) {
      window.jQuery(document).on("click", ".lnb select + .nice-select li", function () {
        var val = window.jQuery(this).attr("data-value");
        if (val && val.startsWith("/")) {
          window.location.href = val;
        }
      });
    }

    document.querySelectorAll("form.seongyu-search-form").forEach(function (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var inp = form.querySelector("input[type='text'], input[type='search']");
        var q = inp ? inp.value.trim() : "";
        window.location.href = q ? "/search?q=" + encodeURIComponent(q) : "/search";
      });
    });

    var quickForm = document.getElementById("seongyuQuickForm");
    if (quickForm) {
      quickForm.addEventListener("submit", function (e) {
        e.preventDefault();
        var fd = new FormData(quickForm);
        var payload = {
          source: "footer_quick",
          name: String(fd.get("name") || "").trim(),
          phone: String(fd.get("phone") || "").trim(),
          service: String(fd.get("service") || "세무기장").trim(),
          agree: fd.get("agree") === "on",
        };
        if (!payload.name || !payload.phone) {
          alert("성함과 연락처를 입력해 주세요.");
          return;
        }
        if (!payload.agree) {
          alert("개인정보 수집 및 이용에 동의해 주세요.");
          return;
        }
        fetch("/api/inquiry", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        })
          .then(function (r) { return r.json(); })
          .then(function (res) {
            if (res.ok) {
              alert("간편 상담 신청이 접수되었습니다. 전담 세무사가 영업시간 기준 3시간 이내에 연락드리겠습니다.");
              quickForm.reset();
            } else {
              alert(res.message || "접수 중 오류가 발생했습니다.");
            }
          })
          .catch(function () {
            alert("네트워크 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.");
          });
      });
    }

    var consultForm = document.getElementById("seongyuConsultForm");
    if (consultForm) {
      consultForm.addEventListener("submit", function (e) {
        e.preventDefault();
        var fd = new FormData(consultForm);
        var payload = {
          source: "consult_page",
          clientType: String(fd.get("clientType") || ""),
          services: fd.getAll("services"),
          industry: String(fd.get("industry") || ""),
          revenue: String(fd.get("revenue") || ""),
          employees: String(fd.get("employees") || ""),
          method: String(fd.get("method") || ""),
          name: String(fd.get("name") || "").trim(),
          company: String(fd.get("company") || "").trim(),
          phone: String(fd.get("phone") || "").trim(),
          email: String(fd.get("email") || "").trim(),
          message: String(fd.get("message") || "").trim(),
          agree: fd.get("agree") === "on",
        };
        if (!payload.name || !payload.phone || payload.message.length < 10) {
          alert("성함, 연락처 및 문의 내용(10자 이상)을 입력해 주세요.");
          return;
        }
        if (!payload.agree) {
          alert("개인정보 수집·이용에 동의해 주세요.");
          return;
        }
        fetch("/api/inquiry", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        })
          .then(function (r) { return r.json(); })
          .then(function (res) {
            var box = document.getElementById("consultResultBox");
            if (res.ok && box) {
              box.classList.add("show");
              consultForm.reset();
              box.scrollIntoView({ behavior: "smooth", block: "center" });
            } else {
              alert(res.message || "접수 중 오류가 발생했습니다.");
            }
          })
          .catch(function () {
            alert("네트워크 오류가 발생했습니다.");
          });
      });
    }

    var caseCards = document.querySelectorAll(".seongyu_case_card");
    if (caseCards.length) {
      var activeCat = "ALL";
      var searchInput = document.getElementById("caseSearchInput");
      var statusEl = document.getElementById("caseSearchStatus");
      var urlQ = new URLSearchParams(window.location.search).get("q");
      if (urlQ && searchInput) searchInput.value = urlQ;

      function setActiveBtn(cat) {
        activeCat = cat;
        document.querySelectorAll(".case_filter_btn").forEach(function (b) {
          b.classList.toggle("on", (b.getAttribute("data-cat") || "ALL") === cat);
        });
      }

      function filterCases() {
        var q = searchInput ? searchInput.value.trim().toLowerCase() : "";
        var visibleCount = 0;
        caseCards.forEach(function (card) {
          var cat = card.getAttribute("data-cat") || "";
          var text = card.textContent.toLowerCase();
          var catOk = activeCat === "ALL" || cat === activeCat;
          var qOk = !q || text.indexOf(q) !== -1;
          var show = catOk && qOk;
          card.style.display = show ? "" : "none";
          if (show) visibleCount += 1;
        });
        if (statusEl) {
          var catLabel = activeCat === "ALL" ? "전체 사례" : activeCat;
          if (q) {
            statusEl.textContent = "[" + catLabel + "] \"" + searchInput.value.trim() + "\" 검색 결과 " + visibleCount + "건";
          } else {
            statusEl.textContent = "[" + catLabel + "] 총 " + visibleCount + "건";
          }
        }
      }

      document.querySelectorAll(".case_filter_btn").forEach(function (btn) {
        btn.addEventListener("click", function () {
          setActiveBtn(btn.getAttribute("data-cat") || "ALL");
          filterCases();
        });
      });

      var caseForm = document.getElementById("caseSearchForm");
      if (caseForm) {
        caseForm.addEventListener("submit", function (e) {
          e.preventDefault();
          setActiveBtn("ALL");
          filterCases();
        });
      }
      if (searchInput) searchInput.addEventListener("input", filterCases);
      filterCases();
    }

    var pressItems = document.querySelectorAll(".seongyu_insight_item");
    var insightInput = document.getElementById("insightSearchInput");
    if (pressItems.length && insightInput) {
      function filterInsights() {
        var q = insightInput.value.trim().toLowerCase();
        pressItems.forEach(function (item) {
          item.style.display = !q || item.textContent.toLowerCase().indexOf(q) !== -1 ? "" : "none";
        });
      }
      var insightForm = document.getElementById("insightSearchForm");
      if (insightForm) insightForm.addEventListener("submit", function (e) { e.preventDefault(); filterInsights(); });
      insightInput.addEventListener("input", filterInsights);
    }

    document.querySelectorAll(".seongyu_faq_q").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var item = btn.closest(".seongyu_faq_item");
        if (item) item.classList.toggle("open");
      });
    });

    document.querySelectorAll("input[type='tel']").forEach(function (inp) {
      inp.addEventListener("input", function () {
        var v = inp.value.replace(/[^0-9]/g, "").slice(0, 11);
        if (v.length >= 8) inp.value = v.replace(/(\d{3})(\d{3,4})(\d{4})/, "$1-$2-$3");
        else if (v.length >= 4) inp.value = v.replace(/(\d{3})(\d+)/, "$1-$2");
        else inp.value = v;
      });
    });

    var solSym = document.querySelector(".solution_sect .seongyu_anim_symbol");
    if (solSym && "IntersectionObserver" in window) {
      var obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var clone = solSym.cloneNode(true);
            solSym.parentNode.replaceChild(clone, solSym);
            solSym = clone;
            obs.disconnect();
          }
        });
      }, { threshold: 0.35 });
      obs.observe(solSym);
    }

    // Mobile/Tablet Hamburger (.ico.ham) & Site Map Drawer (.site_map)
    var hamBtn = document.querySelector(".header .util_wrap .ico.ham");
    var siteMap = document.querySelector(".site_map");
    var siteMapClose = document.querySelector(".site_map .close_btn");
    // NOTE: pages also bind a jQuery handler that adds "active" — use add (idempotent), never toggle,
    // otherwise the two handlers cancel each other out and the drawer never opens.
    if (hamBtn && siteMap) {
      hamBtn.addEventListener("click", function (e) {
        e.preventDefault();
        siteMap.classList.add("active");
        document.documentElement.classList.add("scroll_none");
      });
    }
    if (siteMapClose && siteMap) {
      siteMapClose.addEventListener("click", function (e) {
        e.preventDefault();
        siteMap.classList.remove("active");
        document.documentElement.classList.remove("scroll_none");
      });
    }

    // Unified Search Page (/search)
    var unifiedResults = document.getElementById("unifiedSearchResults");
    if (unifiedResults) {
      var SEARCH_INDEX = [
        // 9 Services
        { group: "세무서비스", title: "법인 · 개인 세무기장", desc: "월간 손익 리포트, 분기 가결산, 원천세·4대보험 관리 및 세액공제 상시 체크", url: "/services/bookkeeping", tags: "기장 장부 월기장 기장료 부가세 원천세 4대보험" },
        { group: "세무서비스", title: "법인세 · 종합소득세 신고", desc: "재무제표 정밀 분석, 가지급금·가수금 리스크 점검 및 파트너 이중 검수 정기 신고", url: "/services/tax-filing", tags: "법인세 종합소득세 종소세 정기신고 세무조정 결산" },
        { group: "세무서비스", title: "상속 · 증여 · 양도소득세", desc: "매도·증여 전 사전 시뮬레이션, 부담부증여, 상속세 신고 및 자금출처 소명", url: "/services/wealth-tax", tags: "상속 증여 양도 양도소득세 부동산 재산제세" },
        { group: "세무서비스", title: "경정청구 · 세액공제 환급", desc: "최근 5년 과납 세금 정밀 재검토 및 사후관리 추징 리스크 사전 검증", url: "/services/tax-refund", tags: "경정청구 환급 세액공제 통합고용 창업중소기업" },
        { group: "세무서비스", title: "세무조사 대응 · 조세불복", desc: "국세청 조사국 출신 노하우로 조사 입회, 과세전적부심사, 조세심판청구 방어", url: "/services/tax-audit", tags: "세무조사 조세불복 이의신청 심판청구 자금출처" },
        { group: "세무서비스", title: "스타트업 · IT · 벤처", desc: "기업부설연구소 R&D 세액공제, 스톡옵션 특례, 정부지원금 및 투자유치 재무 정비", url: "/services/startup", tags: "스타트업 벤처 IT R&D 연구소 스톡옵션" },
        { group: "세무서비스", title: "온라인 커머스 · 플랫폼", desc: "스마트스토어·쿠팡·PG사 총매출 대사, 해외 구매대행 부가세 및 법인 전환 진단", url: "/services/ecommerce", tags: "커머스 쇼핑몰 오픈마켓 쿠팡 스마트스토어 부가세" },
        { group: "세무서비스", title: "병·의원 · 전문직", desc: "면세·과세 겸영 안분 계산, 고가 의료장비 감가상각, 성실신고확인 및 MSO 자문", url: "/services/medical", tags: "병의원 병원 의원 치과 전문직 성실신고" },
        { group: "세무서비스", title: "건설 · 제조 · 도소매", desc: "기성고 매출 인식, 일용직·외주 인건비 적격증빙, 재고·원가율 모니터링", url: "/services/manufacturing", tags: "건설 제조 도소매 기성고 원가 재고 일용직" },

        // 8 Cases + Pricing + Location
        { group: "절세·환급 사례", title: "IT 스타트업 최근 4개년 통합고용·R&D 세액공제 1억 4,800만 원 환급", desc: "사후관리 추징 리스크 없는 안전 구간만 선별 경정청구하여 전액 환급", url: "/cases?q=경정청구", tags: "경정청구 스타트업 환급 법인세" },
        { group: "절세·환급 사례", title: "중견 제조법인 정기 세무조사 추징 예상세액 78% 감액 방어", desc: "실제 거래 증빙과 원가 수불 내역 소명으로 가공경비·가지급금 쟁점 방어", url: "/cases?q=세무조사", tags: "세무조사 제조 가지급금 소명" },
        { group: "절세·환급 사례", title: "상가·주택 자산가 부담부증여 vs 일반증여 시뮬레이션 2.1억 절감", desc: "양도세 중과와 취득세까지 합산 비교한 단계적 사전 증여 플랜 설계", url: "/cases?q=상속", tags: "증여 부담부증여 양도세 부동산" },
        { group: "절세·환급 사례", title: "연 매출 18억 온라인 커머스 법인 전환으로 합산 세부담 34% 절감", desc: "성실신고 대비 포괄양수도 법인 전환 및 오픈마켓 총매출 대사 구축", url: "/cases?q=법인전환", tags: "법인전환 커머스 성실신고 기장" },
        { group: "절세·환급 사례", title: "상속 개시 전 2년 내 예금 인출 추정상속재산 4.5억 전액 소명", desc: "자금 흐름 복원 및 시가 감정평가 활용으로 상속·양도세 동시 절감", url: "/cases?q=추정상속", tags: "상속 상속세 감정평가 소명" },
        { group: "절세·환급 사례", title: "누적 가지급금 5억 원 배당·자기주식 복합 상환으로 합법 정리", desc: "결산 전 임원 퇴직금 규정 정비 및 차등배당 시뮬레이션 실행", url: "/cases?q=가지급금", tags: "가지급금 법인세 기장 배당" },
        { group: "절세·환급 사례", title: "겸영 병의원 면세·과세 공통매입세액 안분 재정비", desc: "의료장비 감가상각 및 성실신고확인 리스크 사전 차단", url: "/cases?q=병의원", tags: "병의원 부가세 면세 과세 성실신고" },
        { group: "절세·환급 사례", title: "강남권 아파트 공동명의 취득 자금출처 조사 증여세 추정 방어", desc: "객관적 이자 지급 내역과 자금 흐름표로 추가 과세 없이 종결", url: "/cases?q=자금출처", tags: "자금출처 세무조사 증여 부동산" },
        { group: "수임료·오시는길", title: "투명 수임료 기준표 (월 세무기장 · 재산제세 · 경정청구)", desc: "개인 10만원~, 법인 18만원~, 양도·증여 30만원~, 경정청구 착수금 0원", url: "/cases#pricing", tags: "수임료 기장료 비용 가격 견적 수수료" },
        { group: "수임료·오시는길", title: "세무법인 선규 서초 본점 오시는 길 및 상담시간 안내", desc: "서울 서초구 서초중앙로 000 선규빌딩 7층 (교대역 도보 3분, 2시간 무료 주차)", url: "/about#loadSect", tags: "오시는길 위치 주소 서초 교대역 주차 전화번호" },

        // 4 Insights + 8 FAQs
        { group: "세법 브리핑·FAQ", title: "[법인절세] 가지급금이 쌓인 법인, 연말 결산 전 반드시 정리해야 하는 이유", desc: "인정이자 익금산입, 지급이자 손금불산입 등 복합 리스크 점검", url: "/insights", tags: "가지급금 연말 결산 법인절세" },
        { group: "세법 브리핑·FAQ", title: "[스타트업] 통합고용세액공제, 신청보다 중요한 '사후관리' 체크리스트", desc: "상시근로자 수 유지 요건 및 추징 예방 가이드", url: "/insights", tags: "통합고용세액공제 스타트업 사후관리" },
        { group: "세법 브리핑·FAQ", title: "[재산세제] 자녀에게 부동산 증여 시 '부담부증여'가 항상 유리할까?", desc: "증여세와 양도소득세 합산 비교 시뮬레이션 필요성", url: "/insights", tags: "부담부증여 증여세 양도세 부동산" },
        { group: "세법 브리핑·FAQ", title: "[커머스] 오픈마켓·PG사 매출 정산, 부가가치세 신고 시 누락 주의", desc: "수수료 차감 전 총 판매금액 기준 신고 및 매입세액 공제", url: "/insights", tags: "부가가치세 부가세 오픈마켓 커머스" },
        { group: "세법 브리핑·FAQ", title: "FAQ: 연도 중간에도 세무기장 대리인 변경(이관)이 가능한가요?", desc: "부가세 신고 직후(2·8월) 또는 분기 말 이관 절차 실무 대행 안내", url: "/insights/faq", tags: "기장 변경 이관 세무사변경" },
        { group: "세법 브리핑·FAQ", title: "FAQ: 초기 개인사업자도 월 기장을 꼭 해야 하나요?", desc: "매출 규모별 월 기장 vs 반기·연간 신고대행 유불리 진단", url: "/insights/faq", tags: "개인사업자 월기장 신고대행 기장료" },
        { group: "세법 브리핑·FAQ", title: "FAQ: 월 기장을 맡기면 급여대장과 4대보험도 처리해 주나요?", desc: "원천세 신고, 입·퇴사자 4대보험 취득·상실 신고 기본 포함", url: "/insights/faq", tags: "급여 4대보험 원천세 연말정산 기장" },
        { group: "세법 브리핑·FAQ", title: "FAQ: 경정청구 검토만 먼저 받아보고 진행 여부를 결정해도 되나요?", desc: "홈택스 1차 무료 진단 후 환급 확정 시에만 약정 수수료 발생", url: "/insights/faq", tags: "경정청구 환급 수수료 무료진단" },
        { group: "세법 브리핑·FAQ", title: "FAQ: 법인 전환은 연 매출이 얼마일 때 고민하는 것이 좋나요?", desc: "성실신고확인 기준 및 한계세율 35~38% 구간 손익분기점 시뮬레이션", url: "/insights/faq", tags: "법인전환 성실신고 매출" },
        { group: "세법 브리핑·FAQ", title: "FAQ: 상속·증여 1회 유료 상담 후 신고 위임 시 자문료는 어떻게 되나요?", desc: "심층 시뮬레이션 후 신고 대리 계약 시 자문료 전액 차감", url: "/insights/faq", tags: "상속 증여 상담 자문료" },
        { group: "세법 브리핑·FAQ", title: "FAQ: 비대면(화상·전화)으로도 전국 어디서나 기장 관리가 가능한가요?", desc: "클라우드 증빙 공유 및 정기 화상 브리핑으로 지방 고객사 전담 관리", url: "/insights/faq", tags: "비대면 화상 전국 기장" },
        { group: "세법 브리핑·FAQ", title: "FAQ: 상담 시 미리 준비할 서류는 무엇인가요? (연간 세무 캘린더 포함)", desc: "사업자등록증, 직전 재무제표, 부가세 신고서 사본 안내", url: "/insights/faq", tags: "서류 준비 연말정산 캘린더 일정" },

        // 3 Partners
        { group: "파트너 세무사", title: "서준호 대표세무사 (법인 컨설팅 · 세무조사 대응 총괄)", desc: "전 서울지방국세청 조사국 · 대형 회계법인 조세본부 시니어 매니저 (가상)", url: "/team/view?idx=1", tags: "서준호 대표세무사 법인 세무조사 불복 가업승계" },
        { group: "파트너 세무사", title: "김유진 파트너세무사 (스타트업 · 커머스 · 병의원 기장 총괄)", desc: "창업진흥원 세무 멘토 · 연 200개 이상 법인·개인사업자 기장·경정청구", url: "/team/view?idx=2", tags: "김유진 파트너세무사 스타트업 커머스 병의원 기장" },
        { group: "파트너 세무사", title: "박태성 파트너세무사 (상속 · 증여 · 양도소득세 재산제세 총괄)", desc: "전 시중은행 WM센터 자산관리 세무자문위원 · 부동산·금융자산 승계 자문", url: "/team/view?idx=3", tags: "박태성 파트너세무사 상속 증여 양도 부동산" },
      ];

      var uForm = document.getElementById("unifiedSearchForm");
      var uInput = document.getElementById("unifiedSearchInput");
      var uSummary = document.getElementById("unifiedSearchSummary");
      var uEmpty = document.getElementById("unifiedSearchEmpty");

      function renderUnifiedSearch(rawQuery) {
        var q = (rawQuery || "").trim();
        var ql = q.toLowerCase();
        var matched = q
          ? SEARCH_INDEX.filter(function (item) {
              return (
                item.title.toLowerCase().indexOf(ql) !== -1 ||
                item.desc.toLowerCase().indexOf(ql) !== -1 ||
                item.tags.toLowerCase().indexOf(ql) !== -1 ||
                item.group.toLowerCase().indexOf(ql) !== -1
              );
            })
          : SEARCH_INDEX.slice(0, 12);

        unifiedResults.innerHTML = "";
        if (q && matched.length === 0) {
          uSummary.textContent = '"' + q + '" 검색 결과 0건';
          uEmpty.style.display = "block";
          return;
        }
        uEmpty.style.display = "none";
        uSummary.textContent = q
          ? '"' + q + '" 통합검색 결과 총 ' + matched.length + "건"
          : "추천 주요 세무서비스 및 핵심 안내 (" + matched.length + "건)";

        var groups = ["세무서비스", "절세·환급 사례", "수임료·오시는길", "세법 브리핑·FAQ", "파트너 세무사"];
        groups.forEach(function (grp) {
          var items = matched.filter(function (x) { return x.group === grp; });
          if (!items.length) return;
          var sec = document.createElement("div");
          sec.style.marginBottom = "4.2rem";
          var h = document.createElement("h3");
          h.textContent = grp + " (" + items.length + ")";
          h.style.cssText = "font-size:2.1rem;font-weight:700;color:#0F1E36;padding-bottom:1.2rem;border-bottom:2px solid #0F1E36;margin-bottom:1.8rem;";
          sec.appendChild(h);

          var grid = document.createElement("div");
          grid.style.cssText = "display:grid;grid-template-columns:repeat(auto-fill,minmax(32rem,1fr));gap:1.8rem;";
          items.forEach(function (it) {
            var a = document.createElement("a");
            a.href = it.url;
            a.style.cssText = "display:block;border:1px solid #e2e8f0;border-radius:1.2rem;padding:2.4rem;background:#fff;transition:transform .2s ease,box-shadow .2s ease;";
            a.innerHTML =
              '<span style="display:inline-block;font-size:1.25rem;font-weight:700;color:#A8894D;margin-bottom:0.8rem;">' + it.group + "</span>" +
              '<p style="font-size:1.8rem;font-weight:700;color:#0F1E36;line-height:1.4;margin-bottom:0.8rem;">' + it.title + "</p>" +
              '<p style="font-size:1.45rem;color:#475569;line-height:1.6;">' + it.desc + "</p>";
            grid.appendChild(a);
          });
          sec.appendChild(grid);
          unifiedResults.appendChild(sec);
        });
      }

      var initQ = new URLSearchParams(window.location.search).get("q") || "";
      if (uInput) uInput.value = initQ;
      renderUnifiedSearch(initQ);

      if (uForm) {
        uForm.addEventListener("submit", function (e) {
          e.preventDefault();
          var val = uInput ? uInput.value.trim() : "";
          var nextUrl = val ? "/search?q=" + encodeURIComponent(val) : "/search";
          window.history.replaceState({}, "", nextUrl);
          renderUnifiedSearch(val);
        });
      }
      if (uInput) {
        uInput.addEventListener("input", function () {
          renderUnifiedSearch(uInput.value);
        });
      }
    }
  });
})();
