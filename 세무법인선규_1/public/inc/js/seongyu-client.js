/* Seongyu Tax Partners — Local Client Interactions */
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    // 1. LNB nice-select navigation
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

    // 2. Hero & Header search forms -> redirect to /cases?q=...
    document.querySelectorAll("form.seongyu-search-form").forEach(function (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var inp = form.querySelector("input[type='text'], input[type='search']");
        var q = inp ? inp.value.trim() : "";
        window.location.href = q ? "/cases?q=" + encodeURIComponent(q) : "/cases";
      });
    });

    // 3. Footer Quick Form -> POST /api/inquiry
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

    // 4. Full Consult Form (/consult) -> POST /api/inquiry
    var consultForm = document.getElementById("seongyuConsultForm");
    if (consultForm) {
      consultForm.addEventListener("submit", function (e) {
        e.preventDefault();
        var fd = new FormData(consultForm);
        var services = fd.getAll("services");
        var payload = {
          source: "consult_page",
          clientType: String(fd.get("clientType") || ""),
          services: services,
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

    // 5. Cases Page local category filter & keyword search
    var caseCards = document.querySelectorAll(".seongyu_case_card");
    if (caseCards.length) {
      var activeCat = "ALL";
      var searchInput = document.getElementById("caseSearchInput");
      var urlQ = new URLSearchParams(window.location.search).get("q");
      if (urlQ && searchInput) searchInput.value = urlQ;

      function filterCases() {
        var q = searchInput ? searchInput.value.trim().toLowerCase() : "";
        caseCards.forEach(function (card) {
          var cat = card.getAttribute("data-cat") || "";
          var text = card.textContent.toLowerCase();
          var catOk = activeCat === "ALL" || cat === activeCat;
          var qOk = !q || text.indexOf(q) !== -1;
          card.style.display = catOk && qOk ? "" : "none";
        });
      }

      document.querySelectorAll(".case_filter_btn").forEach(function (btn) {
        btn.addEventListener("click", function () {
          document.querySelectorAll(".case_filter_btn").forEach(function (b) {
            b.classList.remove("on");
          });
          btn.classList.add("on");
          activeCat = btn.getAttribute("data-cat") || "ALL";
          filterCases();
        });
      });

      var caseForm = document.getElementById("caseSearchForm");
      if (caseForm) {
        caseForm.addEventListener("submit", function (e) {
          e.preventDefault();
          filterCases();
        });
      }
      if (searchInput) {
        searchInput.addEventListener("input", filterCases);
      }
      filterCases();
    }

    // 6. Insights Page local search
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
      if (insightForm) {
        insightForm.addEventListener("submit", function (e) {
          e.preventDefault();
          filterInsights();
        });
      }
      insightInput.addEventListener("input", filterInsights);
    }

    // 7. FAQ Accordion
    document.querySelectorAll(".seongyu_faq_q").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var item = btn.closest(".seongyu_faq_item");
        if (item) item.classList.toggle("open");
      });
    });

    // 8. Phone auto-hyphen
    document.querySelectorAll("input[type='tel']").forEach(function (inp) {
      inp.addEventListener("input", function () {
        var v = inp.value.replace(/[^0-9]/g, "").slice(0, 11);
        if (v.length >= 8) {
          inp.value = v.replace(/(\d{3})(\d{3,4})(\d{4})/, "$1-$2-$3");
        } else if (v.length >= 4) {
          inp.value = v.replace(/(\d{3})(\d+)/, "$1-$2");
        } else {
          inp.value = v;
        }
      });
    });

    // 9. Replay symbol line-drawing animation when .solution_sect enters viewport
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
  });
})();
