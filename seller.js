/**
 * SmartBuy AI - Seller Suite Controller
 * Implements Seller Inventory CRUD, Competitor Price Benchmarking, Buy-Box Recommender,
 * 8-Factor Net Profit Calculator, and 30-Day ML Demand Forecasting.
 */

class SmartBuySeller {
  constructor() {
    this.sellerProducts = [];
    this.analytics = null;
    this.activeSkuDetail = null;
    this.analyticsChartInstance = null;
  }

  async init() {
    await this.loadSellerProducts();
    await this.loadAnalytics();
    this.setupProfitCalculatorDefaults();
  }

  async loadSellerProducts() {
    const res = await window.smartbuyAPI.getSellerProducts();
    this.sellerProducts = res.products || window.SMARTBUY_DATA.seller_products;
    this.renderInventoryTable();
  }

  async loadAnalytics() {
    this.analytics = await window.smartbuyAPI.getSellerAnalytics();
    this.renderAnalyticsCards();
    this.renderAnalyticsChart();
  }

  renderAnalyticsCards() {
    if (!this.analytics) return;
    const revEl = document.getElementById("seller-total-revenue");
    const profitEl = document.getElementById("seller-net-profit");
    const marginEl = document.getElementById("seller-net-margin");
    const aovEl = document.getElementById("seller-aov");

    if (revEl) revEl.textContent = `₹${this.analytics.total_revenue.toLocaleString()}`;
    if (profitEl) profitEl.textContent = `₹${this.analytics.net_profit.toLocaleString()}`;
    if (marginEl) marginEl.textContent = `${this.analytics.net_margin_pct}%`;
    if (aovEl) aovEl.textContent = `₹${this.analytics.avg_order_value.toLocaleString()}`;
  }

  renderAnalyticsChart() {
    const canvas = document.getElementById("seller-revenue-chart");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (this.analyticsChartInstance) {
      this.analyticsChartInstance.destroy();
    }

    this.analyticsChartInstance = new Chart(ctx, {
      type: "bar",
      data: {
        labels: ["Week 1", "Week 2", "Week 3", "Week 4 (Current)"],
        datasets: [
          {
            label: "Gross Revenue (₹)",
            data: [98000, 115000, 132000, 141250],
            backgroundColor: "#4f46e5",
            borderRadius: 6
          },
          {
            label: "Net Profit (₹)",
            data: [22540, 26450, 30360, 32720],
            backgroundColor: "#10b981",
            borderRadius: 6
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: "top", labels: { font: { size: 11 } } },
          tooltip: {
            callbacks: {
              label: function(c) {
                return ` ${c.dataset.label}: ₹${c.raw.toLocaleString()}`;
              }
            }
          }
        },
        scales: {
          y: {
            grid: { color: "#f1f5f9" },
            ticks: {
              callback: function(v) { return "₹" + (v/1000) + "k"; },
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

  renderInventoryTable() {
    const tbody = document.getElementById("seller-inventory-table-body");
    if (!tbody) return;

    tbody.innerHTML = this.sellerProducts.map(p => {
      const stockStatus = p.stock_quantity <= 15 
        ? '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 text-rose-700">Low Stock</span>' 
        : '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-700">Optimal</span>';

      return `
        <tr class="hover:bg-slate-50/80 transition-colors border-b border-slate-100">
          <td class="py-3 px-4">
            <div class="font-bold text-xs text-slate-900">${p.title}</div>
            <div class="text-[10px] text-slate-400 font-mono mt-0.5">${p.sku}</div>
          </td>
          <td class="py-3 px-4 font-bold text-xs text-slate-800">
            ₹${p.selling_price.toLocaleString()}
          </td>
          <td class="py-3 px-4">
            <div class="flex items-center gap-2">
              <span class="font-bold text-xs text-slate-800">${p.stock_quantity} units</span>
              ${stockStatus}
            </div>
          </td>
          <td class="py-3 px-4">
            <div class="text-xs font-semibold text-slate-700">Buy-Box: <strong class="text-indigo-600">₹${p.competitors.buy_box_price.toLocaleString()}</strong></div>
            <div class="text-[10px] text-slate-500">${p.competitors.buy_box_winner}</div>
          </td>
          <td class="py-3 px-4">
            <div class="text-xs font-bold ${
              p.demand_forecast.reorder_recommendation === 'CRITICAL_STOCKOUT_RISK' ? 'text-rose-600' : 'text-slate-700'
            }">
              ${p.demand_forecast.days_of_stock_remaining} days left
            </div>
            <div class="text-[10px] text-slate-400">Run-rate: ${p.demand_forecast.daily_velocity} /day</div>
          </td>
          <td class="py-3 px-4 text-right">
            <div class="flex items-center justify-end gap-1.5">
              <button 
                onclick="smartbuySeller.loadSkuIntoProfitCalculator(${p.id})"
                class="px-2.5 py-1.5 rounded-lg text-[11px] font-bold bg-indigo-50 text-indigo-700 hover:bg-indigo-100 transition-colors"
                title="Calculate 8-factor profit"
              >
                🧮 Profit
              </button>
              <button 
                onclick="smartbuySeller.openSkuDetailModal(${p.id})"
                class="px-2.5 py-1.5 rounded-lg text-[11px] font-bold bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
                title="View competitors & AI demand"
              >
                📈 Forecast
              </button>
              <button 
                onclick="smartbuySeller.deleteSku(${p.id})"
                class="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 transition-colors"
                title="Delete SKU"
              >
                🗑️
              </button>
            </div>
          </td>
        </tr>
      `;
    }).join("");
  }

  // 8-FACTOR PROFIT CALCULATOR CONTROLLER
  setupProfitCalculatorDefaults() {
    this.calculateProfit();
  }

  loadSkuIntoProfitCalculator(skuId) {
    const item = this.sellerProducts.find(x => x.id === skuId) || this.sellerProducts[0];
    document.getElementById("calc-selling-price").value = item.selling_price;
    document.getElementById("calc-acquisition-cost").value = item.costs.acquisition_cost;
    document.getElementById("calc-shipping-cost").value = item.costs.shipping_cost;
    document.getElementById("calc-packaging-cost").value = item.costs.packaging_cost;
    document.getElementById("calc-commission-pct").value = item.costs.platform_commission_pct;
    document.getElementById("calc-return-pct").value = item.costs.return_allowance_pct;
    document.getElementById("calc-marketing-cost").value = item.costs.marketing_cost;
    document.getElementById("calc-gst-pct").value = item.costs.gst_pct;

    this.calculateProfit();
    window.app.showToast(`Loaded costs for ${item.title.substring(0, 24)}...`, "info");
    
    // Smooth scroll to profit section if mobile
    document.getElementById("profit-calculator-card")?.scrollIntoView({ behavior: 'smooth' });
  }

  async calculateProfit() {
    const costPayload = {
      selling_price: parseFloat(document.getElementById("calc-selling-price")?.value || 0),
      acquisition_cost: parseFloat(document.getElementById("calc-acquisition-cost")?.value || 0),
      shipping_cost: parseFloat(document.getElementById("calc-shipping-cost")?.value || 0),
      packaging_cost: parseFloat(document.getElementById("calc-packaging-cost")?.value || 0),
      platform_commission_pct: parseFloat(document.getElementById("calc-commission-pct")?.value || 0),
      return_allowance_pct: parseFloat(document.getElementById("calc-return-pct")?.value || 0),
      marketing_cost: parseFloat(document.getElementById("calc-marketing-cost")?.value || 0),
      gst_pct: parseFloat(document.getElementById("calc-gst-pct")?.value || 18.0)
    };

    const res = await window.smartbuyAPI.calculateSellerProfit(costPayload);

    // Update Output widgets
    const netProfitEl = document.getElementById("calc-res-net-profit");
    const marginEl = document.getElementById("calc-res-margin");
    const breakEvenEl = document.getElementById("calc-res-breakeven");
    const verdictBanner = document.getElementById("calc-res-verdict-banner");

    if (netProfitEl) netProfitEl.textContent = `₹${parseFloat(res.net_profit).toLocaleString()}`;
    if (marginEl) marginEl.textContent = `${res.net_margin_percentage}%`;
    if (breakEvenEl) breakEvenEl.textContent = `₹${parseFloat(res.break_even_price).toLocaleString()}`;

    // Detailed breakdown list
    const bdContainer = document.getElementById("calc-cost-breakdown-list");
    if (bdContainer) {
      bdContainer.innerHTML = `
        <div class="flex justify-between py-1 border-b border-slate-100">
          <span class="text-slate-500">Acquisition / COGS:</span>
          <span class="font-bold text-slate-800">₹${res.breakdown.acquisition_cost}</span>
        </div>
        <div class="flex justify-between py-1 border-b border-slate-100">
          <span class="text-slate-500">Platform Commission:</span>
          <span class="font-bold text-slate-800">₹${res.breakdown.platform_commission}</span>
        </div>
        <div class="flex justify-between py-1 border-b border-slate-100">
          <span class="text-slate-500">Logistics & Shipping:</span>
          <span class="font-bold text-slate-800">₹${res.breakdown.shipping_cost}</span>
        </div>
        <div class="flex justify-between py-1 border-b border-slate-100">
          <span class="text-slate-500">Packaging Overhead:</span>
          <span class="font-bold text-slate-800">₹${res.breakdown.packaging_cost}</span>
        </div>
        <div class="flex justify-between py-1 border-b border-slate-100">
          <span class="text-slate-500">Return Allowance:</span>
          <span class="font-bold text-slate-800">₹${res.breakdown.return_overhead}</span>
        </div>
        <div class="flex justify-between py-1 border-b border-slate-100">
          <span class="text-slate-500">Marketing / Ad Surcharge:</span>
          <span class="font-bold text-slate-800">₹${res.breakdown.marketing_surcharge}</span>
        </div>
        <div class="flex justify-between py-1 border-b border-slate-100">
          <span class="text-slate-500">Tax / GST Liability:</span>
          <span class="font-bold text-slate-800">₹${res.breakdown.gst_liability}</span>
        </div>
        <div class="flex justify-between py-1.5 font-bold text-slate-900 bg-slate-50 px-2 rounded-lg mt-1">
          <span>Total Operating Expenses:</span>
          <span class="text-rose-600">₹${res.breakdown.total_operating_cost}</span>
        </div>
      `;
    }

    if (verdictBanner) {
      if (res.is_profitable) {
        verdictBanner.className = "p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center justify-between";
        verdictBanner.innerHTML = `
          <span>✅ Net Profitable Sale (${res.net_margin_percentage}% margin)</span>
          <span class="text-[10px] uppercase font-bold px-2 py-0.5 bg-emerald-200 rounded">Safe Margin</span>
        `;
      } else {
        verdictBanner.className = "p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold flex items-center justify-between";
        verdictBanner.innerHTML = `
          <span>⚠️ Loss-Making Listing! Net Loss: ₹${Math.abs(res.net_profit)}</span>
          <span class="text-[10px] uppercase font-bold px-2 py-0.5 bg-rose-200 rounded">Deficit</span>
        `;
      }
    }
  }

  // SKU DETAIL & DEMAND FORECAST MODAL
  async openSkuDetailModal(skuId) {
    const item = this.sellerProducts.find(x => x.id === skuId) || this.sellerProducts[0];
    this.activeSkuDetail = item;

    const compData = await window.smartbuyAPI.getCompetitorBenchmarking(skuId);
    const demandData = await window.smartbuyAPI.getDemandForecast(skuId);

    const modal = document.getElementById("seller-sku-modal");
    if (!modal) return;

    document.getElementById("modal-sku-title").textContent = item.title;
    document.getElementById("modal-sku-code").textContent = `SKU: ${item.sku} | In Stock: ${item.stock_quantity} units`;

    // Competitor Benchmarking
    document.getElementById("modal-sku-comp-min").textContent = `₹${compData.competitors.min_price.toLocaleString()}`;
    document.getElementById("modal-sku-comp-max").textContent = `₹${compData.competitors.max_price.toLocaleString()}`;
    document.getElementById("modal-sku-comp-buybox").textContent = `₹${compData.competitors.buy_box_price.toLocaleString()}`;

    // Dynamic Buy-Box Recommendation
    const bbRecBox = document.getElementById("modal-sku-buybox-rec");
    bbRecBox.innerHTML = `
      <div class="p-4 bg-indigo-50 border border-indigo-200 rounded-xl">
        <div class="flex items-center justify-between">
          <span class="text-xs font-bold text-indigo-900">Recommended Buy-Box Undercut Price</span>
          <span class="text-lg font-black text-indigo-700">₹${compData.buy_box_recommendation.recommended_undercut_price.toLocaleString()}</span>
        </div>
        <p class="text-xs text-slate-600 mt-1.5 leading-relaxed">
          ${compData.buy_box_recommendation.rationale}
        </p>
        <div class="mt-3 flex justify-end">
          <button 
            onclick="smartbuySeller.applyBuyBoxPrice(${item.id}, ${compData.buy_box_recommendation.recommended_undercut_price})"
            class="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg transition-colors"
          >
            Apply Undercut Price
          </button>
        </div>
      </div>
    `;

    // Demand Forecast & Run-Rate
    const demandBox = document.getElementById("modal-sku-demand-box");
    demandBox.innerHTML = `
      <div class="grid grid-cols-3 gap-3 text-center my-3">
        <div class="bg-slate-50 p-2.5 rounded-xl border border-slate-200">
          <span class="text-[10px] text-slate-400 uppercase font-semibold">Daily Velocity</span>
          <div class="text-base font-extrabold text-slate-800">${demandData.daily_velocity} /day</div>
        </div>
        <div class="bg-indigo-50 p-2.5 rounded-xl border border-indigo-200">
          <span class="text-[10px] text-indigo-500 uppercase font-semibold">30-Day Projected</span>
          <div class="text-base font-black text-indigo-700">${demandData.projected_30_days} units</div>
        </div>
        <div class="bg-slate-50 p-2.5 rounded-xl border border-slate-200">
          <span class="text-[10px] text-slate-400 uppercase font-semibold">95% CI Range</span>
          <div class="text-xs font-bold text-slate-700 mt-1">${demandData.confidence_lower} – ${demandData.confidence_upper}</div>
        </div>
      </div>

      <div class="p-3 bg-slate-900 text-white rounded-xl text-xs flex items-center justify-between">
        <div>
          <span class="text-slate-400 text-[10px]">Reorder Recommendation:</span>
          <div class="font-bold text-emerald-400">${demandData.reorder_recommendation.replace(/_/g, " ")}</div>
        </div>
        <div class="text-right">
          <span class="text-slate-400 text-[10px]">Restock Target:</span>
          <div class="font-black text-white">+${demandData.recommended_reorder_qty} units</div>
        </div>
      </div>
    `;

    modal.classList.remove("hidden");
  }

  closeSkuDetailModal() {
    const modal = document.getElementById("seller-sku-modal");
    if (modal) modal.classList.add("hidden");
  }

  async applyBuyBoxPrice(skuId, newPrice) {
    await window.smartbuyAPI.updateSellerProduct(skuId, { selling_price: newPrice });
    await this.loadSellerProducts();
    this.closeSkuDetailModal();
    window.app.showToast(`Price updated to ₹${newPrice.toLocaleString()} to capture Buy-Box!`, "success");
  }

  openAddSkuModal() {
    const modal = document.getElementById("seller-add-sku-modal");
    if (modal) modal.classList.remove("hidden");
  }

  closeAddSkuModal() {
    const modal = document.getElementById("seller-add-sku-modal");
    if (modal) modal.classList.add("hidden");
  }

  async handleAddSkuSubmit(event) {
    event.preventDefault();
    const title = document.getElementById("new-sku-title").value.trim();
    const sku = document.getElementById("new-sku-code").value.trim();
    const sellingPrice = parseFloat(document.getElementById("new-sku-price").value);
    const stock = parseInt(document.getElementById("new-sku-stock").value);
    const acqCost = parseFloat(document.getElementById("new-sku-acq").value || (sellingPrice * 0.7));

    // Duplicate SKU check (replicates backend test_seller_duplicate_sku_rejected)
    const exists = this.sellerProducts.some(p => p.sku.toLowerCase() === sku.toLowerCase());
    if (exists) {
      window.app.showToast(`SKU '${sku}' already exists! Prevented duplicate entry.`, "error");
      return;
    }

    const payload = {
      title,
      sku,
      selling_price: sellingPrice,
      stock_quantity: stock,
      costs: {
        acquisition_cost: acqCost,
        shipping_cost: 70,
        packaging_cost: 30,
        platform_commission_pct: 8.0,
        return_allowance_pct: 2.0,
        marketing_cost: 50,
        gst_pct: 18.0
      }
    };

    await window.smartbuyAPI.createSellerProduct(payload);
    await this.loadSellerProducts();
    this.closeAddSkuModal();
    window.app.showToast(`SKU ${sku} created successfully!`, "success");
  }

  async deleteSku(skuId) {
    if (!confirm("Are you sure you want to delete this SKU from your seller catalog?")) return;
    await window.smartbuyAPI.deleteSellerProduct(skuId);
    await this.loadSellerProducts();
    window.app.showToast("SKU deleted from catalog", "info");
  }
}

window.smartbuySeller = new SmartBuySeller();
