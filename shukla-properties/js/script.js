/**
 * Shukla Properties — A Shukla Group Consultancy
 * Shared Vanilla JavaScript for Navigation, Filtering, Validation & WhatsApp Integration
 */

(function () {
  "use strict";

  const CONSULTANTS = {
    vishal: {
      name: "Vishal Shukla",
      phoneDisplay: "7703871009",
      whatsappNumber: "917703871009"
    },
    sk: {
      name: "S.K. Shukla",
      phoneDisplay: "9899728544",
      whatsappNumber: "919899728544"
    }
  };

  function buildWhatsAppUrl(number, message) {
    return "https://wa.me/" + number + "?text=" + encodeURIComponent(message);
  }

  function getCurrentPageName() {
    const path = window.location.pathname;
    const file = path.split("/").pop();
    if (!file || file === "/") {
      return "index.html";
    }
    return file.toLowerCase();
  }

  /* --------------------------------------------------------------------------
     1. Active Navigation State
     -------------------------------------------------------------------------- */
  function initActiveNav() {
    const currentPage = getCurrentPageName();
    const links = document.querySelectorAll(".nav-link, .mobile-nav-link");

    links.forEach(function (link) {
      const href = (link.getAttribute("href") || "").split("#")[0].toLowerCase();
      if (href === currentPage) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
      } else {
        link.classList.remove("active");
        link.removeAttribute("aria-current");
      }
    });
  }

  /* --------------------------------------------------------------------------
     2. Mobile Navigation Drawer
     -------------------------------------------------------------------------- */
  function initMobileNav() {
    const toggleBtn = document.getElementById("nav-toggle");
    const closeBtn = document.getElementById("drawer-close");
    const drawer = document.getElementById("mobile-drawer");
    const backdrop = document.getElementById("mobile-backdrop");

    if (!toggleBtn || !drawer || !backdrop) {
      return;
    }

    function openDrawer() {
      drawer.classList.add("open");
      backdrop.classList.add("open");
      drawer.setAttribute("aria-hidden", "false");
      toggleBtn.setAttribute("aria-expanded", "true");
      document.body.classList.add("nav-open");
    }

    function closeDrawer() {
      drawer.classList.remove("open");
      backdrop.classList.remove("open");
      drawer.setAttribute("aria-hidden", "true");
      toggleBtn.setAttribute("aria-expanded", "false");
      document.body.classList.remove("nav-open");
    }

    toggleBtn.addEventListener("click", function () {
      const isOpen = drawer.classList.contains("open");
      if (isOpen) {
        closeDrawer();
      } else {
        openDrawer();
      }
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", closeDrawer);
    }

    backdrop.addEventListener("click", closeDrawer);

    drawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeDrawer);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && drawer.classList.contains("open")) {
        closeDrawer();
        toggleBtn.focus();
      }
    });
  }

  /* --------------------------------------------------------------------------
     3. Floating WhatsApp Popover
     -------------------------------------------------------------------------- */
  function initWhatsAppWidget() {
    const trigger = document.getElementById("whatsapp-trigger");
    const popover = document.getElementById("whatsapp-popover");
    const closeBtn = document.getElementById("whatsapp-popover-close");

    if (!trigger || !popover) {
      return;
    }

    const pageContextMap = {
      "index.html":
        "Hello Shukla Properties, I am interested in exploring properties in Noida and Greater Noida. Please contact me.",
      "about.html":
        "Hello Shukla Properties, I would like to connect with your team regarding property consultation in Noida.",
      "properties.html":
        "Hello Shukla Properties, I am exploring property options on your website and would like current availability details.",
      "services.html":
        "Hello Shukla Properties, I would like assistance with your real estate consultancy services in Noida / Greater Noida.",
      "contact.html":
        "Hello Shukla Properties, I would like to speak with a property consultant regarding Noida / Greater Noida properties."
    };

    const pageMessage =
      pageContextMap[getCurrentPageName()] || pageContextMap["index.html"];

    const vishalLink = document.getElementById("float-wa-vishal");
    const skLink = document.getElementById("float-wa-sk");

    if (vishalLink) {
      vishalLink.href = buildWhatsAppUrl(
        CONSULTANTS.vishal.whatsappNumber,
        pageMessage
      );
    }
    if (skLink) {
      skLink.href = buildWhatsAppUrl(
        CONSULTANTS.sk.whatsappNumber,
        pageMessage
      );
    }

    function togglePopover(forceOpen) {
      const nextState =
        typeof forceOpen === "boolean"
          ? forceOpen
          : !popover.classList.contains("open");
      popover.classList.toggle("open", nextState);
      trigger.setAttribute("aria-expanded", nextState ? "true" : "false");
    }

    trigger.addEventListener("click", function (e) {
      e.stopPropagation();
      togglePopover();
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        togglePopover(false);
      });
    }

    document.addEventListener("click", function (e) {
      if (
        popover.classList.contains("open") &&
        !popover.contains(e.target) &&
        !trigger.contains(e.target)
      ) {
        togglePopover(false);
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && popover.classList.contains("open")) {
        togglePopover(false);
        trigger.focus();
      }
    });
  }

  /* --------------------------------------------------------------------------
     4. Validation Helpers
     -------------------------------------------------------------------------- */
  function normalizeIndianPhone(value) {
    const digits = (value || "").replace(/\D/g, "");
    if (digits.length === 12 && digits.startsWith("91")) {
      return digits.slice(2);
    }
    if (digits.length === 11 && digits.startsWith("0")) {
      return digits.slice(1);
    }
    return digits;
  }

  function isValidIndianMobile(value) {
    const cleaned = normalizeIndianPhone(value);
    return /^[6-9]\d{9}$/.test(cleaned);
  }

  function setFieldError(inputEl, errorEl, message) {
    if (!inputEl || !errorEl) {
      return;
    }
    if (message) {
      inputEl.classList.add("is-invalid");
      inputEl.setAttribute("aria-invalid", "true");
      errorEl.textContent = message;
    } else {
      inputEl.classList.remove("is-invalid");
      inputEl.removeAttribute("aria-invalid");
      errorEl.textContent = "";
    }
  }

  /* --------------------------------------------------------------------------
     5. Homepage Quick Enquiry Form (index.html)
     -------------------------------------------------------------------------- */
  function initHeroEnquiryForm() {
    const form = document.getElementById("hero-enquiry-form");
    if (!form) {
      return;
    }

    const intentEl = document.getElementById("hero-intent");
    const typeEl = document.getElementById("hero-type");
    const locationEl = document.getElementById("hero-location");
    const nameEl = document.getElementById("hero-name");
    const phoneEl = document.getElementById("hero-phone");
    const nameErr = document.getElementById("hero-name-error");
    const phoneErr = document.getElementById("hero-phone-error");
    const feedback = document.getElementById("hero-form-feedback");
    const waVishal = document.getElementById("hero-wa-vishal");
    const waSk = document.getElementById("hero-wa-sk");

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      let isValid = true;

      const nameVal = (nameEl.value || "").trim();
      const phoneVal = (phoneEl.value || "").trim();

      if (nameVal.length < 2) {
        setFieldError(nameEl, nameErr, "Please enter your name (at least 2 characters).");
        isValid = false;
      } else {
        setFieldError(nameEl, nameErr, "");
      }

      if (!isValidIndianMobile(phoneVal)) {
        setFieldError(
          phoneEl,
          phoneErr,
          "Please enter a valid 10-digit Indian mobile number."
        );
        isValid = false;
      } else {
        setFieldError(phoneEl, phoneErr, "");
      }

      if (!isValid) {
        return;
      }

      const cleanPhone = normalizeIndianPhone(phoneVal);
      const summaryMessage =
        "Hello Shukla Properties, my name is " +
        nameVal +
        " (Phone: +91 " +
        cleanPhone +
        "). I want to " +
        intentEl.value +
        " a " +
        typeEl.value +
        " property in " +
        locationEl.value +
        ". Please share suitable options.";

      if (waVishal) {
        waVishal.href = buildWhatsAppUrl(
          CONSULTANTS.vishal.whatsappNumber,
          summaryMessage
        );
      }
      if (waSk) {
        waSk.href = buildWhatsAppUrl(
          CONSULTANTS.sk.whatsappNumber,
          summaryMessage
        );
      }

      if (feedback) {
        feedback.classList.add("visible");
      }
    });
  }

  /* --------------------------------------------------------------------------
     6. Properties Page Filtering & Search (properties.html)
     -------------------------------------------------------------------------- */
  function initPropertyFilters() {
    const grid = document.getElementById("properties-grid");
    if (!grid) {
      return;
    }

    const searchEl = document.getElementById("filter-search");
    const locationEl = document.getElementById("filter-location");
    const intentEl = document.getElementById("filter-intent");
    const typeEl = document.getElementById("filter-type");
    const resetBtn = document.getElementById("filter-reset");
    const emptyResetBtn = document.getElementById("empty-reset");
    const countEl = document.getElementById("results-count");
    const emptyStateEl = document.getElementById("empty-state");
    const cards = Array.from(grid.querySelectorAll(".property-card"));

    // Read URL query parameters if navigated from Home / Locations / Services
    const params = new URLSearchParams(window.location.search);
    if (params.get("location") && locationEl) {
      const targetLoc = params.get("location");
      const matchingOption = Array.from(locationEl.options).find(function (opt) {
        return opt.value.toLowerCase() === targetLoc.toLowerCase();
      });
      if (matchingOption) {
        locationEl.value = matchingOption.value;
      }
    }
    if (params.get("intent") && intentEl) {
      const targetIntent = params.get("intent");
      const matchingOpt = Array.from(intentEl.options).find(function (opt) {
        return opt.value.toLowerCase() === targetIntent.toLowerCase();
      });
      if (matchingOpt) {
        intentEl.value = matchingOpt.value;
      }
    }
    if (params.get("type") && typeEl) {
      const targetType = params.get("type");
      const matchingOpt = Array.from(typeEl.options).find(function (opt) {
        return opt.value.toLowerCase() === targetType.toLowerCase();
      });
      if (matchingOpt) {
        typeEl.value = matchingOpt.value;
      }
    }
    if (params.get("q") && searchEl) {
      searchEl.value = params.get("q");
    }

    function applyFilters() {
      const query = (searchEl ? searchEl.value : "").trim().toLowerCase();
      const loc = locationEl ? locationEl.value : "all";
      const intent = intentEl ? intentEl.value : "all";
      const propType = typeEl ? typeEl.value : "all";

      let visibleCount = 0;

      cards.forEach(function (card) {
        const cardLocTokens = (card.dataset.location || "")
          .toLowerCase()
          .split("|")
          .map(function (t) {
            return t.trim();
          });
        const cardIntent = (card.dataset.intent || "").toLowerCase();
        const cardType = (card.dataset.type || "").toLowerCase();
        const cardSearch = (card.dataset.search || card.textContent || "").toLowerCase();

        const matchesQuery = !query || cardSearch.indexOf(query) !== -1;
        const matchesLoc =
          loc === "all" || cardLocTokens.indexOf(loc.toLowerCase()) !== -1;
        const matchesIntent =
          intent === "all" || cardIntent === intent.toLowerCase();
        const matchesType =
          propType === "all" || cardType === propType.toLowerCase();

        const visible =
          matchesQuery && matchesLoc && matchesIntent && matchesType;
        card.style.display = visible ? "" : "none";
        if (visible) {
          visibleCount += 1;
        }
      });

      if (countEl) {
        countEl.textContent =
          "Showing " +
          visibleCount +
          " of " +
          cards.length +
          " illustrative property opportunities";
      }

      if (emptyStateEl) {
        emptyStateEl.classList.toggle("visible", visibleCount === 0);
      }
    }

    function resetAllFilters() {
      if (searchEl) searchEl.value = "";
      if (locationEl) locationEl.value = "all";
      if (intentEl) intentEl.value = "all";
      if (typeEl) typeEl.value = "all";
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, "", window.location.pathname);
      }
      applyFilters();
    }

    [searchEl, locationEl, intentEl, typeEl].forEach(function (el) {
      if (!el) return;
      const eventName = el.tagName === "INPUT" ? "input" : "change";
      el.addEventListener(eventName, applyFilters);
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", resetAllFilters);
    }
    if (emptyResetBtn) {
      emptyResetBtn.addEventListener("click", resetAllFilters);
    }

    applyFilters();
  }

  /* --------------------------------------------------------------------------
     7. Contact Page Form Validation & Query Prefill (contact.html)
     -------------------------------------------------------------------------- */
  function initContactForm() {
    const form = document.getElementById("contact-enquiry-form");
    if (!form) {
      return;
    }

    const nameEl = document.getElementById("contact-name");
    const phoneEl = document.getElementById("contact-phone");
    const emailEl = document.getElementById("contact-email");
    const serviceEl = document.getElementById("contact-service");
    const typeEl = document.getElementById("contact-type");
    const locationEl = document.getElementById("contact-location");
    const messageEl = document.getElementById("contact-message");

    const nameErr = document.getElementById("contact-name-error");
    const phoneErr = document.getElementById("contact-phone-error");
    const emailErr = document.getElementById("contact-email-error");
    const messageErr = document.getElementById("contact-message-error");

    const feedbackBox = document.getElementById("contact-feedback");
    const summaryTextEl = document.getElementById("contact-summary-preview");
    const waVishalBtn = document.getElementById("contact-wa-vishal");
    const waSkBtn = document.getElementById("contact-wa-sk");
    const copyBtn = document.getElementById("contact-copy-btn");

    // Prefill from URL query params (from Service or Property cards)
    const params = new URLSearchParams(window.location.search);
    const paramService = params.get("service");
    const paramProperty = params.get("property");
    const paramLocation = params.get("location");
    const paramType = params.get("type");

    if (paramService && serviceEl) {
      const opt = Array.from(serviceEl.options).find(function (o) {
        return o.value.toLowerCase() === paramService.toLowerCase();
      });
      if (opt) {
        serviceEl.value = opt.value;
      }
    }
    if (paramType && typeEl) {
      const opt = Array.from(typeEl.options).find(function (o) {
        return o.value.toLowerCase() === paramType.toLowerCase();
      });
      if (opt) {
        typeEl.value = opt.value;
      }
    }
    if (paramLocation && locationEl) {
      const opt = Array.from(locationEl.options).find(function (o) {
        return o.value.toLowerCase() === paramLocation.toLowerCase();
      });
      if (opt) {
        locationEl.value = opt.value;
      }
    }
    if (paramProperty && messageEl && !messageEl.value) {
      messageEl.value =
        "I would like current availability and details regarding: " +
        paramProperty +
        ".";
    }

    let lastFormattedSummary = "";

    function validateContactForm() {
      let valid = true;

      const nameVal = (nameEl.value || "").trim();
      const phoneVal = (phoneEl.value || "").trim();
      const emailVal = (emailEl.value || "").trim();
      const msgVal = (messageEl.value || "").trim();

      if (nameVal.length < 2) {
        setFieldError(nameEl, nameErr, "Please enter your full name.");
        valid = false;
      } else {
        setFieldError(nameEl, nameErr, "");
      }

      if (!isValidIndianMobile(phoneVal)) {
        setFieldError(
          phoneEl,
          phoneErr,
          "Enter a valid 10-digit Indian mobile number (e.g. 98XXXXXXXX)."
        );
        valid = false;
      } else {
        setFieldError(phoneEl, phoneErr, "");
      }

      if (emailVal && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        setFieldError(emailEl, emailErr, "Please enter a valid email address.");
        valid = false;
      } else {
        setFieldError(emailEl, emailErr, "");
      }

      if (msgVal.length < 8) {
        setFieldError(
          messageEl,
          messageErr,
          "Please share brief property requirements (at least 8 characters)."
        );
        valid = false;
      } else {
        setFieldError(messageEl, messageErr, "");
      }

      return valid;
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      if (!validateContactForm()) {
        return;
      }

      const cleanPhone = normalizeIndianPhone(phoneEl.value);
      const emailPart = emailEl.value.trim()
        ? " | Email: " + emailEl.value.trim()
        : "";

      lastFormattedSummary =
        "Hello Shukla Properties, I am submitting a property enquiry:\n" +
        "Name: " +
        nameEl.value.trim() +
        "\n" +
        "Phone: +91 " +
        cleanPhone +
        emailPart +
        "\n" +
        "Service: " +
        serviceEl.value +
        "\n" +
        "Property Category: " +
        typeEl.value +
        "\n" +
        "Preferred Location: " +
        locationEl.value +
        "\n" +
        "Requirement: " +
        messageEl.value.trim();

      if (summaryTextEl) {
        summaryTextEl.textContent = lastFormattedSummary;
      }
      if (waVishalBtn) {
        waVishalBtn.href = buildWhatsAppUrl(
          CONSULTANTS.vishal.whatsappNumber,
          lastFormattedSummary
        );
      }
      if (waSkBtn) {
        waSkBtn.href = buildWhatsAppUrl(
          CONSULTANTS.sk.whatsappNumber,
          lastFormattedSummary
        );
      }
      if (feedbackBox) {
        feedbackBox.classList.add("visible");
        feedbackBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });

    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        if (!lastFormattedSummary) return;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(lastFormattedSummary).then(function () {
            copyBtn.textContent = "Copied Enquiry Details";
            setTimeout(function () {
              copyBtn.textContent = "Copy Enquiry Text";
            }, 2200);
          });
        }
      });
    }
  }

  /* --------------------------------------------------------------------------
     Initialize All Components on DOM Ready
     -------------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", function () {
    initActiveNav();
    initMobileNav();
    initWhatsAppWidget();
    initHeroEnquiryForm();
    initPropertyFilters();
    initContactForm();
  });
})();
