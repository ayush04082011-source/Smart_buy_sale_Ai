/**
 * SmartBuy AI - Frontend Mock & Preloaded Catalog Data
 * Aligned with SmartBuy AI Backend Report (35 catalog items, 23 DB tables, 55-week price series, 8-factor seller economics)
 */

window.SMARTBUY_DATA = {
  categories: [
    { id: 1, name: "All Categories", slug: "all" },
    { id: 2, name: "Smartphones & Mobile", slug: "smartphones" },
    { id: 3, name: "Audio & Headphones", slug: "audio" },
    { id: 4, name: "Smart Wearables", slug: "wearables" },
    { id: 5, name: "Laptops & Computing", slug: "laptops" },
    { id: 6, name: "Home & Kitchen", slug: "home-kitchen" }
  ],

  platforms: [
    { id: 1, name: "Amazon India", slug: "amazon", base_url: "https://amazon.in", badge_color: "#f59e0b", logo: "📦 Amazon" },
    { id: 2, name: "Flipkart", slug: "flipkart", base_url: "https://flipkart.com", badge_color: "#2563eb", logo: "⚡ Flipkart" },
    { id: 3, name: "Meesho", slug: "meesho", base_url: "https://meesho.com", badge_color: "#db2777", logo: "🛍️ Meesho" }
  ],

  products: [
    {
      id: 1,
      title: "Sony WH-1000XM4 Wireless Noise Cancelling Headphones",
      brand: "Sony",
      category_id: 3,
      category_name: "Audio & Headphones",
      sku: "SONY-WH1000XM4-BLK",
      rating: 4.7,
      reviews_count: 8420,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80",
      description: "Industry-leading digital noise cancellation with Dual Noise Sensor technology. Up to 30-hour battery life with quick charging (10 min charge for 5 hours of playback). Touch sensor controls and Speak-to-chat technology.",
      listings: [
        { id: 101, platform_id: 1, platform_name: "Amazon India", listed_price: 18499, discount: 500, shipping_fee: 100, current_price: 18099, in_stock: true, delivery_days: 1 },
        { id: 102, platform_id: 2, platform_name: "Flipkart", listed_price: 17499, discount: 500, shipping_fee: 0, current_price: 16999, in_stock: true, delivery_days: 2, is_buy_box: true },
        { id: 103, platform_id: 3, platform_name: "Meesho", listed_price: 17899, discount: 200, shipping_fee: 50, current_price: 17749, in_stock: true, delivery_days: 4 }
      ],
      ai_intelligence: {
        recommendation: "BUY_NOW",
        current_price: 16999,
        predicted_next_price: 17499,
        trend: "RISING",
        confidence_score: 0.88,
        is_sufficient_data: true,
        explanation: "Current price ₹16,999 on Flipkart is near its 30-day low. Machine learning persistence baseline forecasts a 2.9% price hike ahead of seasonal demand.",
        best_platform: "Flipkart",
        max_savings: 1500
      },
      price_history: [
        { date: "2026-09-01", price: 19999, platform: "Amazon India" },
        { date: "2026-09-15", price: 19499, platform: "Amazon India" },
        { date: "2026-10-01", price: 18999, platform: "Flipkart" },
        { date: "2026-10-15", price: 17999, platform: "Flipkart" },
        { date: "2026-11-01", price: 17499, platform: "Flipkart" },
        { date: "2026-11-15", price: 16999, platform: "Flipkart" },
        { date: "2026-11-23", price: 16999, platform: "Flipkart" }
      ]
    },
    {
      id: 2,
      title: "Apple iPhone 15 (128 GB) - Midnight Black",
      brand: "Apple",
      category_id: 2,
      category_name: "Smartphones & Mobile",
      sku: "APPL-IPH15-128-BLK",
      rating: 4.8,
      reviews_count: 14500,
      image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&auto=format&fit=crop&q=80",
      description: "Dynamic Island bubbles up alerts and Live Activities. 48MP Main camera with 2x Telephoto. Super Retina XDR display with USB-C and Aerospace-grade aluminum design.",
      listings: [
        { id: 201, platform_id: 1, platform_name: "Amazon India", listed_price: 69999, discount: 2000, shipping_fee: 0, current_price: 67999, in_stock: true, delivery_days: 1, is_buy_box: true },
        { id: 202, platform_id: 2, platform_name: "Flipkart", listed_price: 70999, discount: 1500, shipping_fee: 0, current_price: 69499, in_stock: true, delivery_days: 2 },
        { id: 203, platform_id: 3, platform_name: "Meesho", listed_price: 72499, discount: 0, shipping_fee: 150, current_price: 72649, in_stock: false, delivery_days: 5 }
      ],
      ai_intelligence: {
        recommendation: "WAIT",
        current_price: 67999,
        predicted_next_price: 65999,
        trend: "FALLING",
        confidence_score: 0.81,
        is_sufficient_data: true,
        explanation: "Price delta indicates upcoming festival discounts. Expected price dip of approx ₹2,000 within 12 days. We recommend holding your purchase.",
        best_platform: "Amazon India",
        max_savings: 4650
      },
      price_history: [
        { date: "2026-09-01", price: 79999, platform: "Amazon India" },
        { date: "2026-09-20", price: 74999, platform: "Amazon India" },
        { date: "2026-10-10", price: 71999, platform: "Flipkart" },
        { date: "2026-11-01", price: 69999, platform: "Amazon India" },
        { date: "2026-11-23", price: 67999, platform: "Amazon India" }
      ]
    },
    {
      id: 3,
      title: "OnePlus Nord CE 4 5G (8GB RAM, 128GB, Celadon Marble)",
      brand: "OnePlus",
      category_id: 2,
      category_name: "Smartphones & Mobile",
      sku: "1PLUS-NORD-CE4-CEL",
      rating: 4.4,
      reviews_count: 5310,
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02560?w=600&auto=format&fit=crop&q=80",
      description: "Qualcomm Snapdragon 7 Gen 3 processor, 100W SUPERVOOC fast charging, 5500 mAh battery, 50MP Sony LYT-600 with OIS camera system, 120Hz AMOLED Display.",
      listings: [
        { id: 301, platform_id: 1, platform_name: "Amazon India", listed_price: 24999, discount: 1000, shipping_fee: 0, current_price: 23999, in_stock: true, delivery_days: 1 },
        { id: 302, platform_id: 2, platform_name: "Flipkart", listed_price: 24999, discount: 1200, shipping_fee: 40, current_price: 23839, in_stock: true, delivery_days: 2 },
        { id: 303, platform_id: 3, platform_name: "Meesho", listed_price: 23999, discount: 500, shipping_fee: 0, current_price: 23499, in_stock: true, delivery_days: 4, is_buy_box: true }
      ],
      ai_intelligence: {
        recommendation: "BUY_NOW",
        current_price: 23499,
        predicted_next_price: 23550,
        trend: "STABLE",
        confidence_score: 0.92,
        is_sufficient_data: true,
        explanation: "Stable price floor detected across major marketplaces. Meesho offers the lowest true cost of ₹23,499 with free delivery.",
        best_platform: "Meesho",
        max_savings: 1500
      },
      price_history: [
        { date: "2026-09-01", price: 24999, platform: "Amazon India" },
        { date: "2026-10-01", price: 24499, platform: "Flipkart" },
        { date: "2026-11-01", price: 23999, platform: "Meesho" },
        { date: "2026-11-23", price: 23499, platform: "Meesho" }
      ]
    },
    {
      id: 4,
      title: "boAt Airdopes 141 Bluetooth Truly Wireless in Ear Earbuds",
      brand: "boAt",
      category_id: 3,
      category_name: "Audio & Headphones",
      sku: "BOAT-AIR-141-CYB",
      rating: 4.1,
      reviews_count: 32000,
      image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&auto=format&fit=crop&q=80",
      description: "42H Playtime, Beast Mode for Low Latency (80ms), ENx Tech for clear calls, ASAP Charge (5 min charge = 75 min playtime), IPX4 water resistance.",
      listings: [
        { id: 401, platform_id: 1, platform_name: "Amazon India", listed_price: 1299, discount: 200, shipping_fee: 40, current_price: 1139, in_stock: true, delivery_days: 1 },
        { id: 402, platform_id: 2, platform_name: "Flipkart", listed_price: 1199, discount: 150, shipping_fee: 0, current_price: 1049, in_stock: true, delivery_days: 2 },
        { id: 403, platform_id: 3, platform_name: "Meesho", listed_price: 999, discount: 50, shipping_fee: 0, current_price: 949, in_stock: true, delivery_days: 3, is_buy_box: true }
      ],
      ai_intelligence: {
        recommendation: "BUY_NOW",
        current_price: 949,
        predicted_next_price: 980,
        trend: "STABLE",
        confidence_score: 0.89,
        is_sufficient_data: true,
        explanation: "Best true-cost bargain on Meesho at ₹949. Sub-₹1,000 prices for this SKU generally revert to ₹1,199 standard MSRP.",
        best_platform: "Meesho",
        max_savings: 350
      },
      price_history: [
        { date: "2026-09-01", price: 1299, platform: "Amazon India" },
        { date: "2026-10-01", price: 1149, platform: "Flipkart" },
        { date: "2026-11-10", price: 999, platform: "Meesho" },
        { date: "2026-11-23", price: 949, platform: "Meesho" }
      ]
    },
    {
      id: 5,
      title: "Samsung Galaxy S24 Ultra 5G (Titanium Gray, 256GB)",
      brand: "Samsung",
      category_id: 2,
      category_name: "Smartphones & Mobile",
      sku: "SAMS-S24U-256-GRY",
      rating: 4.8,
      reviews_count: 6180,
      image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&auto=format&fit=crop&q=80",
      description: "Galaxy AI features including Circle to Search, Live Translate, and Note Assist. 200MP Quad Tele System with Titanium frame and embedded S Pen.",
      listings: [
        { id: 501, platform_id: 1, platform_name: "Amazon India", listed_price: 129999, discount: 5000, shipping_fee: 0, current_price: 124999, in_stock: true, delivery_days: 1, is_buy_box: true },
        { id: 502, platform_id: 2, platform_name: "Flipkart", listed_price: 131999, discount: 4000, shipping_fee: 0, current_price: 127999, in_stock: true, delivery_days: 2 },
        { id: 503, platform_id: 3, platform_name: "Meesho", listed_price: 134999, discount: 1000, shipping_fee: 100, current_price: 134099, in_stock: false, delivery_days: 6 }
      ],
      ai_intelligence: {
        recommendation: "WAIT",
        current_price: 124999,
        predicted_next_price: 119999,
        trend: "FALLING",
        confidence_score: 0.86,
        is_sufficient_data: true,
        explanation: "Flagship cycle discount alert. Historical trend patterns demonstrate a 4.2% drop as newer quarterly batches enter distribution.",
        best_platform: "Amazon India",
        max_savings: 9100
      },
      price_history: [
        { date: "2026-08-01", price: 134999, platform: "Amazon India" },
        { date: "2026-09-15", price: 129999, platform: "Amazon India" },
        { date: "2026-10-15", price: 127999, platform: "Amazon India" },
        { date: "2026-11-23", price: 124999, platform: "Amazon India" }
      ]
    },
    {
      id: 6,
      title: "Noise ColorFit Pulse 2 Max 1.85\" Display Bluetooth Calling Smartwatch",
      brand: "Noise",
      category_id: 4,
      category_name: "Smart Wearables",
      sku: "NOIS-PULSE2M-BLU",
      rating: 4.2,
      reviews_count: 11200,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80",
      description: "1.85-inch TFT LCD, 550 nits brightness, Bluetooth calling with Tru Sync technology, 10-day battery life, 100 sports modes, Smart DND.",
      listings: [
        { id: 601, platform_id: 1, platform_name: "Amazon India", listed_price: 1499, discount: 100, shipping_fee: 40, current_price: 1439, in_stock: true, delivery_days: 1 },
        { id: 602, platform_id: 2, platform_name: "Flipkart", listed_price: 1399, discount: 150, shipping_fee: 0, current_price: 1249, in_stock: true, delivery_days: 2, is_buy_box: true },
        { id: 603, platform_id: 3, platform_name: "Meesho", listed_price: 1349, discount: 50, shipping_fee: 0, current_price: 1299, in_stock: true, delivery_days: 3 }
      ],
      ai_intelligence: {
        recommendation: "BUY_NOW",
        current_price: 1249,
        predicted_next_price: 1320,
        trend: "RISING",
        confidence_score: 0.84,
        is_sufficient_data: true,
        explanation: "Flipkart flash deal is expiring within 24 hours. Price is 15% lower than 60-day moving average.",
        best_platform: "Flipkart",
        max_savings: 250
      },
      price_history: [
        { date: "2026-09-01", price: 1699, platform: "Amazon India" },
        { date: "2026-10-01", price: 1499, platform: "Flipkart" },
        { date: "2026-11-01", price: 1349, platform: "Flipkart" },
        { date: "2026-11-23", price: 1249, platform: "Flipkart" }
      ]
    },
    {
      id: 7,
      title: "Lenovo IdeaPad Slim 3 12th Gen Intel Core i3 15.6\" FHD Laptop",
      brand: "Lenovo",
      category_id: 5,
      category_name: "Laptops & Computing",
      sku: "LEN-SLIM3-I3-12G",
      rating: 4.3,
      reviews_count: 4100,
      image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&auto=format&fit=crop&q=80",
      description: "12th Gen Intel Core i3-1215U, 8GB RAM, 512GB SSD, Windows 11, Office Home 2021, Rapid Charge (2 hours runtime in 15 min), 1.63 kg lightweight design.",
      listings: [
        { id: 701, platform_id: 1, platform_name: "Amazon India", listed_price: 38990, discount: 1500, shipping_fee: 0, current_price: 37490, in_stock: true, delivery_days: 1, is_buy_box: true },
        { id: 702, platform_id: 2, platform_name: "Flipkart", listed_price: 39490, discount: 1000, shipping_fee: 0, current_price: 38490, in_stock: true, delivery_days: 2 },
        { id: 703, platform_id: 3, platform_name: "Meesho", listed_price: 41200, discount: 500, shipping_fee: 150, current_price: 40850, in_stock: false, delivery_days: 5 }
      ],
      ai_intelligence: {
        recommendation: "BUY_NOW",
        current_price: 37490,
        predicted_next_price: 37800,
        trend: "STABLE",
        confidence_score: 0.87,
        is_sufficient_data: true,
        explanation: "Amazon India offers the best net checkout price at ₹37,490 including instant bank coupon.",
        best_platform: "Amazon India",
        max_savings: 3360
      },
      price_history: [
        { date: "2026-09-01", price: 42990, platform: "Amazon India" },
        { date: "2026-10-01", price: 39990, platform: "Amazon India" },
        { date: "2026-11-01", price: 38490, platform: "Amazon India" },
        { date: "2026-11-23", price: 37490, platform: "Amazon India" }
      ]
    },
    {
      id: 8,
      title: "Philips Daily Collection HD9200/90 4.1L 1400W Air Fryer with Rapid Air Tech",
      brand: "Philips",
      category_id: 6,
      category_name: "Home & Kitchen",
      sku: "PHIL-AIRFRY-HD9200",
      rating: 4.6,
      reviews_count: 9800,
      image: "https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?w=600&auto=format&fit=crop&q=80",
      description: "Fry with up to 90% less fat. Rapid Air Technology for healthy frying, baking, grilling, and roasting. Time and temperature control with NutriU recipe app integration.",
      listings: [
        { id: 801, platform_id: 1, platform_name: "Amazon India", listed_price: 6499, discount: 500, shipping_fee: 0, current_price: 5999, in_stock: true, delivery_days: 1 },
        { id: 802, platform_id: 2, platform_name: "Flipkart", listed_price: 6299, discount: 450, shipping_fee: 0, current_price: 5849, in_stock: true, delivery_days: 2, is_buy_box: true },
        { id: 803, platform_id: 3, platform_name: "Meesho", listed_price: 6150, discount: 200, shipping_fee: 60, current_price: 6010, in_stock: true, delivery_days: 4 }
      ],
      ai_intelligence: {
        recommendation: "BUY_NOW",
        current_price: 5849,
        predicted_next_price: 6100,
        trend: "RISING",
        confidence_score: 0.90,
        is_sufficient_data: true,
        explanation: "Flipkart true cost ₹5,849 beats Amazon by ₹150. Price momentum signals upcoming upward revision.",
        best_platform: "Flipkart",
        max_savings: 650
      },
      price_history: [
        { date: "2026-09-01", price: 6999, platform: "Amazon India" },
        { date: "2026-10-01", price: 6499, platform: "Flipkart" },
        { date: "2026-11-01", price: 6199, platform: "Flipkart" },
        { date: "2026-11-23", price: 5849, platform: "Flipkart" }
      ]
    }
  ],

  // Seller Sample Data (for Seller Suite)
  seller_products: [
    {
      id: 1,
      seller_id: 10,
      product_id: 1,
      title: "Sony WH-1000XM4 Wireless Noise Cancelling Headphones",
      sku: "SLR-SONY-XM4-01",
      selling_price: 17299,
      stock_quantity: 48,
      is_active: true,
      costs: {
        acquisition_cost: 13500,
        shipping_cost: 180,
        packaging_cost: 75,
        platform_commission_pct: 7.5,
        return_allowance_pct: 2.0,
        marketing_cost: 250,
        gst_pct: 18.0
      },
      competitors: {
        min_price: 16999,
        max_price: 18499,
        avg_price: 17615,
        buy_box_price: 16999,
        buy_box_winner: "Flipkart Direct"
      },
      demand_forecast: {
        daily_velocity: 2.4,
        projected_30_days: 72,
        confidence_lower: 58,
        confidence_upper: 86,
        days_of_stock_remaining: 20,
        reorder_recommendation: "REORDER_SOON",
        recommended_reorder_qty: 60
      }
    },
    {
      id: 2,
      seller_id: 10,
      product_id: 4,
      title: "boAt Airdopes 141 Bluetooth Truly Wireless Earbuds",
      sku: "SLR-BOAT-141-99",
      selling_price: 1099,
      stock_quantity: 215,
      is_active: true,
      costs: {
        acquisition_cost: 620,
        shipping_cost: 65,
        packaging_cost: 30,
        platform_commission_pct: 8.0,
        return_allowance_pct: 3.0,
        marketing_cost: 45,
        gst_pct: 18.0
      },
      competitors: {
        min_price: 949,
        max_price: 1299,
        avg_price: 1115,
        buy_box_price: 949,
        buy_box_winner: "Meesho TopSeller"
      },
      demand_forecast: {
        daily_velocity: 8.6,
        projected_30_days: 258,
        confidence_lower: 215,
        confidence_upper: 301,
        days_of_stock_remaining: 25,
        reorder_recommendation: "OPTIMAL",
        recommended_reorder_qty: 150
      }
    },
    {
      id: 3,
      seller_id: 10,
      product_id: 6,
      title: "Noise ColorFit Pulse 2 Max 1.85\" Display Smartwatch",
      sku: "SLR-NOIS-PULSE2-55",
      selling_price: 1249,
      stock_quantity: 14,
      is_active: true,
      costs: {
        acquisition_cost: 820,
        shipping_cost: 70,
        packaging_cost: 35,
        platform_commission_pct: 8.5,
        return_allowance_pct: 2.5,
        marketing_cost: 50,
        gst_pct: 18.0
      },
      competitors: {
        min_price: 1249,
        max_price: 1499,
        avg_price: 1362,
        buy_box_price: 1249,
        buy_box_winner: "You (Winning Buy-Box)"
      },
      demand_forecast: {
        daily_velocity: 3.1,
        projected_30_days: 93,
        confidence_lower: 74,
        confidence_upper: 112,
        days_of_stock_remaining: 4,
        reorder_recommendation: "CRITICAL_STOCKOUT_RISK",
        recommended_reorder_qty: 100
      }
    }
  ],

  seller_analytics: {
    period: "Last 30 Days",
    total_revenue: 486250,
    total_costs: 374180,
    net_profit: 112070,
    net_margin_pct: 23.05,
    total_orders: 412,
    avg_order_value: 1180.22,
    return_rate_pct: 2.8,
    buy_box_win_rate: 64.2
  },

  buyer_dashboard: {
    saved_items_count: 5,
    active_cart_count: 2,
    total_cart_savings: 1850,
    tracked_price_alerts: [
      { id: 1, product_title: "Apple iPhone 15 (128 GB)", target_price: 65000, current_price: 67999, status: "MONITORING" },
      { id: 2, product_title: "Samsung Galaxy S24 Ultra", target_price: 120000, current_price: 124999, status: "MONITORING" }
    ],
    recommendations: [
      { product_id: 1, score: 0.94, reason: "Based on your interest in Sony and Noise audio gear" },
      { product_id: 6, score: 0.88, reason: "Frequently paired with Bluetooth headphones" }
    ]
  }
};
