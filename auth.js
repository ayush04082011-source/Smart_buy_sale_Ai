/**
 * SmartBuy AI - Authentication & Role-Based Access Control (RBAC) Module
 * Handles Login, Register, JWT state, Role switching (BUYER / SELLER / ADMIN),
 * and dynamic UI adjustments.
 */

class SmartBuyAuth {
  constructor() {
    this.currentUser = null;
    this.init();
  }

  init() {
    const savedUser = localStorage.getItem("smartbuy_current_user");
    if (savedUser) {
      try {
        this.currentUser = JSON.parse(savedUser);
      } catch (e) {
        this.currentUser = null;
      }
    }

    // Default to Buyer demo if none saved
    if (!this.currentUser) {
      this.currentUser = {
        id: 1,
        email: "buyer@smartbuy.ai",
        full_name: "Ayush Sharma",
        role: "BUYER",
        city: "Bengaluru",
        state: "Karnataka"
      };
      localStorage.setItem("smartbuy_current_user", JSON.stringify(this.currentUser));
      window.smartbuyAPI.setTokens("demo_access_token_buyer", "demo_refresh_token_buyer");
    }

    this.updateUserUI();
  }

  isAuthenticated() {
    return !!window.smartbuyAPI.getAuthToken();
  }

  getRole() {
    return this.currentUser ? this.currentUser.role : "ANONYMOUS";
  }

  async login(email, password) {
    try {
      const res = await window.smartbuyAPI.login(email, password);
      if (res && res.user) {
        this.currentUser = res.user;
        localStorage.setItem("smartbuy_current_user", JSON.stringify(this.currentUser));
        this.updateUserUI();
        window.app.showToast(`Welcome back, ${this.currentUser.full_name}! Signed in as ${this.currentUser.role}`, "success");
        return { success: true, user: this.currentUser };
      }
    } catch (err) {
      window.app.showToast(err.message || "Login failed. Check your credentials.", "error");
      return { success: false, error: err.message };
    }
  }

  async register(userData) {
    try {
      const res = await window.smartbuyAPI.register(userData);
      if (res && res.user) {
        this.currentUser = res.user;
        localStorage.setItem("smartbuy_current_user", JSON.stringify(this.currentUser));
        this.updateUserUI();
        window.app.showToast(`Account created! Welcome ${this.currentUser.full_name} (${this.currentUser.role})`, "success");
        return { success: true, user: this.currentUser };
      }
    } catch (err) {
      window.app.showToast(err.message || "Registration failed.", "error");
      return { success: false, error: err.message };
    }
  }

  async logout() {
    await window.smartbuyAPI.logout();
    this.currentUser = null;
    this.updateUserUI();
    window.app.showToast("Signed out successfully", "info");
    window.app.switchView("buyer");
  }

  switchRole(targetRole) {
    if (!this.currentUser) {
      this.currentUser = { id: 1, email: "user@smartbuy.ai", full_name: "Ayush Sharma", role: targetRole };
    } else {
      this.currentUser.role = targetRole;
      if (targetRole === "SELLER") {
        this.currentUser.business_name = "TechZone Retail & Electronics Pvt Ltd";
        this.currentUser.email = "seller@smartbuy.ai";
      } else {
        this.currentUser.email = "buyer@smartbuy.ai";
      }
    }
    localStorage.setItem("smartbuy_current_user", JSON.stringify(this.currentUser));
    this.updateUserUI();
    window.app.showToast(`Role switched to ${targetRole}`, "info");

    if (targetRole === "SELLER") {
      window.app.switchView("seller");
    } else {
      window.app.switchView("buyer");
    }
  }

  updateUserUI() {
    const userBadge = document.getElementById("nav-user-badge");
    const userNameEl = document.getElementById("nav-user-name");
    const userRoleEl = document.getElementById("nav-user-role");
    const rolePill = document.getElementById("role-pill-indicator");
    const suiteToggleBuyer = document.getElementById("tab-btn-buyer");
    const suiteToggleSeller = document.getElementById("tab-btn-seller");

    if (this.currentUser) {
      if (userNameEl) userNameEl.textContent = this.currentUser.full_name.split(" ")[0];
      if (userRoleEl) userRoleEl.textContent = this.currentUser.role;
      if (rolePill) {
        rolePill.textContent = this.currentUser.role;
        rolePill.className = `px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase tracking-wider ${
          this.currentUser.role === 'SELLER' 
            ? 'bg-purple-100 text-purple-700 border border-purple-300' 
            : this.currentUser.role === 'ADMIN'
            ? 'bg-rose-100 text-rose-700 border border-rose-300'
            : 'bg-emerald-100 text-emerald-700 border border-emerald-300'
        }`;
      }
    }
  }
}

window.smartbuyAuth = new SmartBuyAuth();
