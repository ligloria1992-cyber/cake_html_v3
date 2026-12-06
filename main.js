/**
 * 小滿手作蛋糕 Siu Mun Patisserie - 主互動腳本 (js/main.js)
 * 功能：
 * 1. 手機版導覽列開關
 * 2. 產品頁口味分類篩選
 * 3. WhatsApp 落單連結處理及 GTM / GA4 dataLayer 事件追蹤 (whatsapp_click)
 */

(function () {
  "use strict";

  // ---------------------------------------------------------------------------
  // 1. 確保 window.dataLayer 已初始化，方便接駁 GTM 與 GA4
  // ---------------------------------------------------------------------------
  window.dataLayer = window.dataLayer || [];

  // ---------------------------------------------------------------------------
  // 2. 手機版漢堡選單開關
  // ---------------------------------------------------------------------------
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      const isOpen = navMenu.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    // 點擊選單項目後自動收起手機選單
    navMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        if (navMenu.classList.contains("is-open")) {
          navMenu.classList.remove("is-open");
          navToggle.setAttribute("aria-expanded", "false");
        }
      });
    });
  }

  // ---------------------------------------------------------------------------
  // 3. 產品頁口味分類篩選 (只於 products.html 執行)
  // ---------------------------------------------------------------------------
  const filterButtons = document.querySelectorAll(".filter-btn");
  const productCards = document.querySelectorAll(".product-card[data-category]");

  if (filterButtons.length > 0 && productCards.length > 0) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const selectedCategory = btn.getAttribute("data-filter");

        filterButtons.forEach(function (b) {
          b.classList.remove("is-active");
          b.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("is-active");
        btn.setAttribute("aria-pressed", "true");

        productCards.forEach(function (card) {
          const cardCategory = card.getAttribute("data-category");
          if (selectedCategory === "all" || cardCategory === selectedCategory) {
            card.classList.remove("is-hidden");
          } else {
            card.classList.add("is-hidden");
          }
        });
      });
    });
  }

  // ---------------------------------------------------------------------------
  // 4. WhatsApp 落單連結追蹤 -> 推送 GA4 自訂事件 whatsapp_click 至 dataLayer
  // ---------------------------------------------------------------------------
  const whatsappLinks = document.querySelectorAll('a[data-track="whatsapp"], a[href*="wa.me"]');

  whatsappLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      const locationLabel = link.getAttribute("data-wa-location") || "unknown";
      const productName = link.getAttribute("data-product") || "general_inquiry";
      const productPrice = link.getAttribute("data-price") || "";

      const eventPayload = {
        event: "whatsapp_click",
        ga4_event_name: "whatsapp_click",
        button_location: locationLabel,
        product_name: productName,
        product_price_hkd: productPrice,
        page_path: window.location.pathname,
        page_title: document.title,
        link_url: link.href
      };

      window.dataLayer.push(eventPayload);
    });
  });
})();
