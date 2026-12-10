/**
 * SmartBuy AI - Main Application Controller
 * Handles SPA navigation, views (Buyer Suite, Seller Suite, Sign In Page),
 * backend health checking, modals, and global toast notifications.
 */

class SmartBuyApp {
  constructor() {
    this.currentView = "buyer"; // 'buyer' | 'seller' | 'signin'
    this.init();
  }

  async init() {
    console.log("🚀 Initializing SmartBuy AI Web Application...");
    
    // Check backend health
    await this.checkBackendStatus();

    // Initialize sub-controllers
    if (window.smartbuyBuyer) await window.smartbuyBuyer.init();
    if (window.smartbuySeller) await window.smartbuySeller.init();

    // Check if user is seller and route appropriately
    if (window.smartbuyAuth && window.smartbuyAuth.getRole() === "SELLER") {
      this.switchView("seller");
    } else {
      this.switchView("buyer");
    }

    // Set periodic backend health ping
    setInterval(() => this.checkBackendStatus(), 12000);
  }

  async checkBackendStatus() {
    const health = await window.smartbuyAPI.checkHealth();
    const statusPill = document.getElementById("backend-status-pill");
    const statusText = document.getElementById("backend-status-text");

    if (statusPill && statusText) {
      if (health.status === "ONLINE") {
        statusPill.className = "flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 cursor-pointer";
        statusText.textContent = "FastAPI 8000: Online";
      } else if (health.status === "MOCK_MODE") {
        statusPill.className = "flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200 cursor-pointer";
        statusText.textContent = "Demo Mock Mode";
      } else {
        statusPill.className = "flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200 cursor-pointer";
        statusText.textContent = "Smart Mode (Demo Fallback)";
      }
    }
  }

  switchView(viewName) {
    this.currentView = viewName;

    // View containers
    const buyerView = document.getElementById("view-buyer-suite");
    const sellerView = document.getElementById("view-seller-suite");
    const signinView = document.getElementById("view-signin-page");

    // Nav tabs
    const buyerTab = document.getElementById("tab-btn-buyer");
    const sellerTab = document.getElementById("tab-btn-seller");

    if (buyerView) buyerView.classList.toggle("hidden", viewName !== "buyer");
    if (sellerView) sellerView.classList.toggle("hidden", viewName !== "seller");
    if (signinView) signinView.classList.toggle("hidden", viewName !== "signin");

    if (buyerTab) {
      buyerTab.className = viewName === "buyer"
        ? "px-4 py-2 rounded-xl text-xs font-bold bg-white text-indigo-700 shadow-sm"
        : "px-4 py-2 rounded-xl text-xs font-medium text-slate-600 hover:text-slate-900";
    }

    if (sellerTab) {
      sellerTab.className = viewName === "seller"
        ? "px-4 py-2 rounded-xl text-xs font-bold bg-white text-indigo-700 shadow-sm"
        : "px-4 py-2 rounded-xl text-xs font-medium text-slate-600 hover:text-slate-900";
    }

    // Scroll to top
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  showToast(message, type = "info") {
    const container = document.getElementById("toast-container");
    if (!container) return;

    const toast = document.createElement("div");
    const colors = {
      success: "bg-emerald-800 text-white border-emerald-700 shadow-emerald-900/20",
      error: "bg-rose-800 text-white border-rose-700 shadow-rose-900/20",
      info: "bg-slate-900 text-white border-slate-800 shadow-slate-900/20"
    };

    toast.className = `p-3.5 px-4 rounded-xl shadow-lg border text-xs font-medium flex items-center gap-2.5 transition-all duration-300 transform translate-y-2 opacity-0 ${colors[type] || colors.info}`;
    
    const icon = type === "success" ? "✓" : (type === "error" ? "✕" : "ℹ");
    toast.innerHTML = `<span class="font-black text-sm">${icon}</span> <span>${message}</span>`;

    container.appendChild(toast);

    // Animate in
    requestAnimationFrame(() => {
      toast.classList.remove("translate-y-2", "opacity-0");
    });

    // Auto remove after 3.5s
    setTimeout(() => {
      toast.classList.add("opacity-0", "translate-y-2");
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }

  openSettingsModal() {
    const modal = document.getElementById("settings-modal");
    if (modal) {
      document.getElementById("settings-api-url").value = window.smartbuyAPI.baseUrl;
      document.getElementById("settings-mock-toggle").checked = window.smartbuyAPI.forceMockMode;
      modal.classList.remove("hidden");
    }
  }

  closeSettingsModal() {
    const modal = document.getElementById("settings-modal");
    if (modal) modal.classList.add("hidden");
  }

  saveSettings() {
    const url = document.getElementById("settings-api-url").value.trim();
    const mock = document.getElementById("settings-mock-toggle").checked;

    if (url) window.smartbuyAPI.setBaseUrl(url);
    window.smartbuyAPI.setMockMode(mock);

    this.checkBackendStatus();
    this.closeSettingsModal();
    this.showToast("API backend preferences saved!", "success");
  }
}

// Global App instantiation
window.addEventListener("DOMContentLoaded", () => {
  window.app = new SmartBuyApp();
});
