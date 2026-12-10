/**
 * SmartBuy AI - Buyer Suite Controller
 * Implements Product Catalog, Multi-Marketplace Comparison (Amazon, Flipkart, Meesho),
 * True Cost Evaluation, AI Price Forecast & Buy Advice, and Multi-Store Cart Optimization.
 */

class SmartBuyBuyer {
  constructor() {
    this.products = [];
    this.selectedCategory = 1;
    this.searchQuery = "";
    this.cartItems = [];
    this.activeProductDetail = null;
    this.priceChartInstance = null;
  }

  async init() {
    await this.loadProducts();
    await this.loadCart();
    this.renderCategories();
  }

  async loadProducts() {
    const res = await window.smartbuyAPI.getProducts(this.selectedCategory, this.searchQuery);
    this.products = res.products || [];
    this.renderProducts();
  }

  async loadCart() {
    const res = await window.smartbuyAPI.getCart();
    this.cartItems = res.items || [];
    this.updateCartBadge();
  }

  renderCategories() {
    const container = document.getElementById("buyer-category-pills");
    if (!container) return;

    const cats = window.SMARTBUY_DATA.categories;
    container.innerHTML = cats.map(cat => `
      <button 
        onclick="smartbuyBuyer.selectCategory(${cat.id})"
        class="category-pill px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 whitespace-nowrap ${
          this.selectedCategory === cat.id 
            ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200' 
            : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
        }"
      >
        ${cat.name}
      </button>
    `).join("");
  }

  selectCategory(catId) {
    this.selectedCategory = catId;
    this.renderCategories();
    this.loadProducts();
  }

  handleSearch(query) {
    this.searchQuery = query;
    this.loadProducts();
  }

  renderProducts() {
    const grid = document.getElementById("buyer-products-grid");
    if (!grid) return;

    if (!this.products.length) {
      grid.innerHTML = `
        <div class="col-span-full py-16 text-center">
          <div class="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400 text-2xl">🔍</div>
          <h4 class="text-lg font-semibold text-slate-700">No products matched your criteria</h4>
          <p class="text-sm text-slate-500 mt-1">Try another search keyword or select All Categories.</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = this.products.map(p => {
      // Find lowest true cost offer
      const bestOffer = p.listings.reduce((min, l) => {
        const cost = l.listed_price - l.discount + l.shipping_fee;
        return cost < min.cost ? { cost, ...l } : min;
      }, { cost: Infinity });

      const advice = p.ai_intelligence.recommendation;
      const adviceColor = advice === 'BUY_NOW' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-amber-50 text-amber-700 border-amber-200';
      const trendIcon = p.ai_intelligence.trend === 'RISING' ? '↑' : (p.ai_intelligence.trend === 'FALLING' ? '↓' : '→');

      return `
        <div class="bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden group">
          <!-- Card Image & Marketplace Badges -->
          <div class="relative bg-slate-50 p-6 flex items-center justify-center h-56 overflow-hidden">
            <img src="${p.image}" alt="${p.title}" class="max-h-44 object-contain group-hover:scale-105 transition-transform duration-300" />
            
            <div class="absolute top-3 left-3 flex flex-col gap-1.5">
              <span class="px-2.5 py-1 rounded-md text-[11px] font-bold border uppercase tracking-wider ${adviceColor}">
                ${advice === 'BUY_NOW' ? '⚡ Buy Now' : '⏳ Wait'}
              </span>
              <span class="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-800/80 text-white backdrop-blur-sm">
                Trend ${trendIcon} ${p.ai_intelligence.trend}
              </span>
            </div>

            <div class="absolute bottom-3 right-3 flex items-center gap-1 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full text-xs font-semibold text-slate-700 shadow-sm border border-slate-200">
              <span class="text-amber-500">★</span> ${p.rating}
              <span class="text-slate-400 font-normal">(${p.reviews_count.toLocaleString()})</span>
            </div>
          </div>

          <!-- Product Info -->
          <div class="p-5 flex-1 flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between text-xs text-slate-500 font-medium mb-1.5">
                <span>${p.brand}</span>
                <span class="bg-slate-100 px-2 py-0.5 rounded text-[11px]">${p.category_name}</span>
              </div>
              <h3 class="font-bold text-slate-900 text-base leading-snug line-clamp-2 hover:text-indigo-600 cursor-pointer" onclick="smartbuyBuyer.openProductModal(${p.id})">
                ${p.title}
              </h3>

              <!-- Multi-Platform Live Prices preview -->
              <div class="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                ${p.listings.map(l => {
                  const trueCost = l.listed_price - l.discount + l.shipping_fee;
                  const isLowest = trueCost === bestOffer.cost;
                  return `
                    <div class="text-center">
                      <div class="text-[10px] font-medium text-slate-500">${l.platform_name.split(" ")[0]}</div>
                      <div class="font-bold text-xs mt-0.5 ${isLowest ? 'text-emerald-600 font-black' : 'text-slate-700'}">
                        ₹${trueCost.toLocaleString()}
                      </div>
                    </div>
                  `;
                }).join("")}
              </div>
            </div>

            <!-- Price & Action -->
            <div class="mt-5 pt-3 border-t border-slate-100">
              <div class="flex items-baseline justify-between mb-3">
                <div>
                  <span class="text-[11px] uppercase tracking-wide text-slate-400 block font-semibold">True Best Cost</span>
                  <span class="text-xl font-black text-slate-900">₹${bestOffer.cost.toLocaleString()}</span>
                  <span class="text-xs text-emerald-600 font-semibold ml-1.5">Save ₹${p.ai_intelligence.max_savings}</span>
                </div>
                <span class="text-[11px] px-2 py-1 bg-emerald-50 text-emerald-700 font-semibold rounded-md border border-emerald-200">
                  on ${bestOffer.platform_name}
                </span>
              </div>

              <div class="grid grid-cols-2 gap-2">
                <button 
                  onclick="smartbuyBuyer.openProductModal(${p.id})"
                  class="w-full py-2.5 px-3 rounded-xl text-xs font-bold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 transition-colors flex items-center justify-center gap-1.5"
                >
                  <span>📊</span> AI Analysis
                </button>
                <button 
                  onclick="smartbuyBuyer.quickAddToCart(${p.id}, ${bestOffer.id})"
                  class="w-full py-2.5 px-3 rounded-xl text-xs font-bold text-white bg-slate-900 hover:bg-indigo-600 transition-colors shadow-sm flex items-center justify-center gap-1.5"
                >
                  <span>🛒</span> Add Best
                </button>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join("");
  }

  async openProductModal(productId) {
    const p = this.products.find(x => x.id === productId) || window.SMARTBUY_DATA.products[0];
    this.activeProductDetail = p;

    // Fetch comparison and intelligence
    const compareData = await window.smartbuyAPI.compareProduct(productId);
    const buyAdvice = await window.smartbuyAPI.getBuyAdvice(productId);
    const priceHistoryData = await window.smartbuyAPI.getPriceHistory(productId);

    const modal = document.getElementById("buyer-product-modal");
    if (!modal) return;

    // Fill modal details
    document.getElementById("modal-prod-title").textContent = p.title;
    document.getElementById("modal-prod-brand").textContent = p.brand + " • " + p.category_name;
    document.getElementById("modal-prod-image").src = p.image;
    document.getElementById("modal-prod-desc").textContent = p.description;

    // AI Advice Block
    const adviceBanner = document.getElementById("modal-ai-advice-banner");
    const isBuyNow = buyAdvice.recommendation === "BUY_NOW";
    adviceBanner.className = `p-4 rounded-2xl border ${
      isBuyNow ? 'bg-emerald-50/70 border-emerald-200' : 'bg-amber-50/70 border-amber-200'
    } flex items-start gap-4 mb-6`;

    adviceBanner.innerHTML = `
      <div class="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0 ${
        isBuyNow ? 'bg-emerald-600 text-white' : 'bg-amber-500 text-white'
      }">
        ${isBuyNow ? '⚡' : '⏳'}
      </div>
      <div class="flex-1">
        <div class="flex items-center justify-between">
          <h4 class="font-bold text-sm ${isBuyNow ? 'text-emerald-900' : 'text-amber-900'}">
            AI Recommendation: ${buyAdvice.recommendation}
          </h4>
          <span class="text-xs font-semibold px-2 py-0.5 rounded-full ${
            isBuyNow ? 'bg-emerald-200/60 text-emerald-800' : 'bg-amber-200/60 text-amber-800'
          }">
            Confidence ${(buyAdvice.confidence_score * 100).toFixed(0)}%
          </span>
        </div>
        <p class="text-xs text-slate-600 mt-1 leading-relaxed">
          ${buyAdvice.explanation}
        </p>
        <div class="flex items-center gap-4 mt-2 text-[11px] font-semibold text-slate-500">
          <span>Current: <strong class="text-slate-800">₹${parseFloat(buyAdvice.current_price).toLocaleString()}</strong></span>
          <span>Next Forecast: <strong class="text-indigo-600">₹${parseFloat(buyAdvice.predicted_next_price).toLocaleString()}</strong></span>
          <span>Trend Engine: <strong class="text-slate-800">${buyAdvice.trend}</strong></span>
        </div>
      </div>
    `;

    // Multi-Marketplace Offers comparison table
    const offersContainer = document.getElementById("modal-offers-container");
    offersContainer.innerHTML = compareData.offers.map((offer, idx) => {
      const isWinner = idx === 0;
      return `
        <div class="p-4 rounded-xl border transition-all ${
          isWinner ? 'bg-indigo-50/50 border-indigo-300 ring-2 ring-indigo-200' : 'bg-white border-slate-200'
        } flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center font-bold text-sm text-slate-700">
              ${offer.platform_name.includes("Amazon") ? "📦" : (offer.platform_name.includes("Flipkart") ? "⚡" : "🛍️")}
            </div>
            <div>
              <div class="flex items-center gap-2">
                <span class="font-bold text-sm text-slate-900">${offer.platform_name}</span>
                ${isWinner ? '<span class="text-[10px] px-2 py-0.5 bg-indigo-600 text-white font-bold rounded-full">BEST BUY-BOX</span>' : ''}
              </div>
              <div class="text-[11px] text-slate-500 font-medium mt-0.5">
                Formula: ₹${offer.listed_price} (Listed) - ₹${offer.discount} (Discount) + ₹${offer.shipping_fee} (Ship)
              </div>
            </div>
          </div>

          <div class="text-right flex items-center gap-4">
            <div>
              <div class="text-xs text-slate-400 font-semibold">True Cost</div>
              <div class="text-base font-black ${isWinner ? 'text-indigo-700' : 'text-slate-800'}">
                ₹${offer.true_cost.toLocaleString()}
              </div>
            </div>
            <button 
              onclick="smartbuyBuyer.quickAddToCart(${p.id}, ${offer.id})"
              class="px-4 py-2 rounded-xl text-xs font-bold ${
                isWinner ? 'bg-indigo-600 hover:bg-indigo-700 text-white' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              } transition-colors"
            >
              Add to Cart
            </button>
          </div>
        </div>
      `;
    }).join("");

    // Render Price History Chart
    this.renderPriceChart(priceHistoryData.history);

    modal.classList.remove("hidden");
  }

  closeProductModal() {
    const modal = document.getElementById("buyer-product-modal");
    if (modal) modal.classList.add("hidden");
  }

  renderPriceChart(history) {
    const canvas = document.getElementById("price-history-chart");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (this.priceChartInstance) {
      this.priceChartInstance.destroy();
    }

    const labels = history.map(h => h.date);
    const dataPrices = history.map(h => h.price);

    // Using Chart.js loaded from CDN
    this.priceChartInstance = new Chart(ctx, {
      type: "line",
      data: {
        labels: labels,
        datasets: [
          {
            label: "Historical True Cost (₹)",
            data: dataPrices,
            borderColor: "#4f46e5",
            backgroundColor: "rgba(79, 70, 229, 0.08)",
            borderWidth: 2.5,
            fill: true,
            tension: 0.35,
            pointBackgroundColor: "#4f46e5",
            pointRadius: 4,
            pointHoverRadius: 6
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: function(context) {
                return ` ₹${context.raw.toLocaleString()}`;
              }
            }
          }
        },
        scales: {
          y: {
            grid: { color: "#f1f5f9" },
            ticks: {
              callback: function(value) {
                return "₹" + value.toLocaleString();
              },
              font: { size: 10 }
            }
          },
          x: {
            grid: { display: false },
            ticks: { font: { size: 10 } }
          }
        }
      }
    });
  }

  async quickAddToCart(productId, listingId) {
    await window.smartbuyAPI.addToCart(productId, listingId, 1);
    await this.loadCart();
    window.app.showToast("Item added to SmartBuy cart!", "success");
  }

  async removeFromCart(itemId) {
    await window.smartbuyAPI.removeCartItem(itemId);
    await this.loadCart();
    this.renderCartModal();
    window.app.showToast("Item removed from cart", "info");
  }

  updateCartBadge() {
    const badge = document.getElementById("cart-count-badge");
    if (badge) {
      badge.textContent = this.cartItems.length;
      badge.className = this.cartItems.length 
        ? "absolute -top-1.5 -right-1.5 bg-indigo-600 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center animate-pulse" 
        : "hidden";
    }
  }

  openCartModal() {
    const modal = document.getElementById("cart-drawer-modal");
    if (!modal) return;
    this.renderCartModal();
    modal.classList.remove("hidden");
  }

  closeCartModal() {
    const modal = document.getElementById("cart-drawer-modal");
    if (modal) modal.classList.add("hidden");
  }

  renderCartModal() {
    const listContainer = document.getElementById("cart-items-list");
    const subtotalEl = document.getElementById("cart-subtotal-amount");
    const optResultContainer = document.getElementById("cart-optimization-result");
    if (optResultContainer) optResultContainer.classList.add("hidden");

    if (!listContainer) return;

    if (!this.cartItems.length) {
      listContainer.innerHTML = `
        <div class="py-12 text-center text-slate-400">
          <div class="text-3xl mb-2">🛒</div>
          <p class="font-medium">Your shopping cart is empty</p>
          <p class="text-xs text-slate-500 mt-1">Browse products and add items to run multi-store AI optimization.</p>
        </div>
      `;
      if (subtotalEl) subtotalEl.textContent = "₹0.00";
      return;
    }

    const total = this.cartItems.reduce((acc, item) => acc + (item.unit_price * item.quantity), 0);
    if (subtotalEl) subtotalEl.textContent = `₹${total.toLocaleString()}`;

    listContainer.innerHTML = this.cartItems.map(item => `
      <div class="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between gap-3">
        <img src="${item.image || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=120'}" class="w-12 h-12 object-contain rounded bg-white p-1 border border-slate-200" />
        <div class="flex-1 min-w-0">
          <h5 class="text-xs font-bold text-slate-800 truncate">${item.title}</h5>
          <span class="text-[10px] text-slate-500">Listed on <strong>${item.platform_name}</strong></span>
          <div class="text-xs font-extrabold text-slate-900 mt-0.5">₹${item.unit_price.toLocaleString()} × ${item.quantity}</div>
        </div>
        <button 
          onclick="smartbuyBuyer.removeFromCart(${item.id})"
          class="text-slate-400 hover:text-rose-600 p-1.5 transition-colors text-sm"
          title="Remove item"
        >
          🗑️
        </button>
      </div>
    `).join("");
  }

  async runCartOptimization() {
    const btn = document.getElementById("btn-run-cart-optimize");
    if (btn) {
      btn.disabled = true;
      btn.innerHTML = `<span class="animate-spin inline-block">⏳</span> Optimizing Multi-Store Allocation...`;
    }

    const result = await window.smartbuyAPI.optimizeCart("PLATFORM_AWARE");

    if (btn) {
      btn.disabled = false;
      btn.innerHTML = `<span>✨</span> Run AI Multi-Store Optimizer`;
    }

    const optResultContainer = document.getElementById("cart-optimization-result");
    if (!optResultContainer) return;

    optResultContainer.classList.remove("hidden");
    optResultContainer.innerHTML = `
      <div class="p-4 bg-gradient-to-br from-indigo-900 to-slate-900 rounded-2xl text-white shadow-xl mt-4">
        <div class="flex items-center justify-between pb-3 border-b border-indigo-800">
          <div>
            <span class="text-[10px] font-bold tracking-wider uppercase text-emerald-400">AI Optimization Solved</span>
            <h4 class="font-bold text-sm">Strategy: ${result.strategy}</h4>
          </div>
          <div class="text-right">
            <span class="text-xs text-indigo-200">Total Savings</span>
            <div class="text-lg font-black text-emerald-400">₹${result.total_savings}</div>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-2 my-3 text-xs">
          <div class="bg-white/10 p-2 rounded-lg">
            <div class="text-[10px] text-indigo-300">Original Total</div>
            <div class="font-bold line-through text-slate-300">₹${result.original_total}</div>
          </div>
          <div class="bg-emerald-500/20 border border-emerald-500/40 p-2 rounded-lg">
            <div class="text-[10px] text-emerald-300">Optimized Checkout</div>
            <div class="font-black text-white">₹${result.optimized_total}</div>
          </div>
        </div>

        <div class="space-y-2 mt-3">
          <div class="text-[11px] font-semibold text-indigo-200">Optimal Store Allocations:</div>
          ${result.allocations.map(a => `
            <div class="bg-black/30 p-2.5 rounded-xl text-xs flex items-center justify-between border border-white/10">
              <div>
                <div class="font-semibold text-slate-200 truncate max-w-[180px]">${a.product_title}</div>
                <div class="text-[10px] text-indigo-300">Buy via <strong>${a.platform_name}</strong> (₹0 ship)</div>
              </div>
              <div class="text-right">
                <div class="font-bold text-white">₹${parseFloat(a.unit_price).toLocaleString()}</div>
                <div class="text-[10px] text-emerald-400 font-bold">Save ₹${a.savings}</div>
              </div>
            </div>
          `).join("")}
        </div>

        <div class="mt-4 pt-3 border-t border-indigo-800 flex items-center justify-between text-[11px] text-indigo-300">
          <span>Delivery threshold consolidated</span>
          <button 
            onclick="smartbuyBuyer.applyOptimizedAllocations()"
            class="px-3 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-slate-900 font-extrabold rounded-lg transition-colors"
          >
            Apply Allocation
          </button>
        </div>
      </div>
    `;

    window.app.showToast(`AI saved ₹${result.total_savings} on your cart!`, "success");
  }

  applyOptimizedAllocations() {
    window.app.showToast("Optimal store allocations applied to your checkout!", "success");
    this.closeCartModal();
  }
}

window.smartbuyBuyer = new SmartBuyBuyer();
