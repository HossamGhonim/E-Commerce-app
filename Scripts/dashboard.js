document.addEventListener("DOMContentLoaded", async function () {
  let STATS = {};
  let SALES = [];
  let ORDERS = [];
  let PRODUCTS = [];
  let NOTIFICATIONS = [];

  const ORDERS_PER_PAGE = 5;
  let ordersCache = [];
  let productsCache = [];
  let salesChart = null;

  // ========================
  // Utils
  // ========================
  function formatCurrency(value) {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(value);
  }

  function formatDateISO(dateStr) {
    const d = new Date(dateStr + "T00:00:00");
    return d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
  }

  function generateMockSales(days) {
    const arr = [];
    const today = new Date();
    for (let i = days - 1; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const iso = d.toISOString().slice(0, 10);
      const base = 500 + Math.sin(i / 5) * 200 + Math.cos(i / 7) * 100;
      const noise = Math.round((Math.random() - 0.5) * 80);
      const revenue = Math.max(50, Math.round((base + noise) * 10) / 10);
      arr.push({ date: iso, revenue });
    }
    return arr;
  }

  function debounce(func, delay) {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => func(...args), delay);
    };
  }

  // ========================
  // KPIs
  // ========================
  function updateKPIs() {
    document.getElementById("kpi-total-sales").textContent = formatCurrency(
      STATS.totalSales
    );
    document.getElementById("kpi-new-users").textContent = STATS.newUsers;
    document.getElementById("kpi-pending-orders").textContent =
      STATS.pendingOrders;
    document.getElementById("kpi-avg-rating").textContent =
      STATS.avgRating.toFixed(1);
  }

  // ========================
  // Chart
  // ========================
  function initSalesChart(rangeDays = 30) {
    const ctx = document.getElementById("salesChart");
    if (!ctx) return;

    if (salesChart) {
      salesChart.destroy();
      salesChart = null;
    }

    const slice = SALES.slice(-rangeDays);

    salesChart = new Chart(ctx, {
      type: "line",
      data: {
        labels: slice.map((s) => formatDateISO(s.date)),
        datasets: [
          {
            label: "Revenue",
            data: slice.map((s) => s.revenue),
            tension: 0.3,
            fill: true,
          },
        ],
      },
      options: {
        animation: false,
        responsive: false,
        maintainAspectRatio: false,
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              callback: (value) => formatCurrency(value),
            },
          },
        },
        plugins: {
          tooltip: {
            callbacks: {
              label: (context) => formatCurrency(context.parsed.y),
            },
          },
        },
      },
    });
  }

  // ========================
  // Orders
  // ========================
  function renderOrders(page = 1) {
    const tbody = document.getElementById("orders-tbody");
    const search = document
      .getElementById("orders-search")
      .value.trim()
      .toLowerCase();
    const status = document.getElementById("orders-status-filter").value;

    let filtered = ordersCache.filter((o) => {
      if (status !== "all" && o.status !== status) return false;
      if (!search) return true;
      return (
        String(o.id).includes(search) ||
        o.customer.toLowerCase().includes(search)
      );
    });

    const total = filtered.length;
    document.getElementById("orders-count").textContent = `${total} orders`;

    const pages = Math.max(1, Math.ceil(total / ORDERS_PER_PAGE));
    page = Math.max(1, Math.min(page, pages));
    const start = (page - 1) * ORDERS_PER_PAGE;
    const pageItems = filtered.slice(start, start + ORDERS_PER_PAGE);

    tbody.innerHTML = "";
    for (const o of pageItems) {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>#${o.id}</td>
        <td>${o.customer}</td>
        <td>${o.date}</td>
        <td>${formatCurrency(o.total)}</td>
        <td><span class="badge ${badgeClassForStatus(o.status)}">${
        o.status
      }</span></td>
        <td>
          <button class="btn btn-sm btn-outline-primary me-1" data-action="view" data-id="${
            o.id
          }">View</button>
          <button class="btn btn-sm btn-success" data-action="ship" data-id="${
            o.id
          }">Ship</button>
        </td>
      `;
      tbody.appendChild(tr);
    }

    const pagUL = document.getElementById("orders-pagination");
    pagUL.innerHTML = "";
    for (let i = 1; i <= pages; i++) {
      const li = document.createElement("li");
      li.className = "page-item " + (i === page ? "active" : "");
      const a = document.createElement("a");
      a.href = "#";
      a.className = "page-link";
      a.textContent = i;
      a.addEventListener("click", (e) => {
        e.preventDefault();
        renderOrders(i);
      });
      li.appendChild(a);
      pagUL.appendChild(li);
    }
  }

  function badgeClassForStatus(status) {
    if (status === "pending") return "bg-warning text-dark";
    if (status === "shipped") return "bg-success";
    if (status === "cancelled") return "bg-danger";
    return "bg-secondary";
  }

  // ========================
  // Products
  // ========================
  function renderProducts() {
    const tbody = document.getElementById("products-tbody");
    const q = document
      .getElementById("product-search")
      .value.trim()
      .toLowerCase();
    const filtered = productsCache.filter((p) =>
      p.name.toLowerCase().includes(q)
    );
    document.getElementById(
      "products-count"
    ).textContent = `${filtered.length} products`;
    tbody.innerHTML = "";
    for (const p of filtered) {
      const tr = document.createElement("tr");
      tr.innerHTML = `
       
        <td>${p.name}</td>
        <td>${formatCurrency(p.price)}</td>
        <td>${p.stock}</td>
      `;
      tbody.appendChild(tr);
    }
  }

  // ========================
  // Notifications
  // ========================
  // function renderNotifications() {
  //   const list = document.getElementById("notifications-list");
  //   list.innerHTML = NOTIFICATIONS.map(
  //     (n) => `<li class="mb-2"><small>${n.text}</small></li>`
  //   ).join("");
  //   document.getElementById("notification-count").textContent =
  //     NOTIFICATIONS.length;
  // }

  // ========================
  // CSV Export
  // ========================
  function exportProductsCSV() {
    const rows = [["id", "name", "price", "stock", "image"]];
    for (const p of productsCache)
      rows.push([p.id, p.name, p.price, p.stock, p.image || ""]);
    const csv = rows
      .map((r) =>
        r.map((v) => '"' + String(v).replace(/"/g, '""') + '"').join(",")
      )
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "products.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  // ========================
  // Events
  // ========================
  document.getElementById("sales-range").addEventListener("change", (e) => {
    const days = parseInt(e.target.value, 10);
    initSalesChart(days);
  });

  document.getElementById("orders-search").addEventListener(
    "input",
    debounce(() => renderOrders(1), 200)
  );
  document
    .getElementById("orders-status-filter")
    .addEventListener("change", () => renderOrders(1));
  document.getElementById("product-search").addEventListener(
    "input",
    debounce(() => renderProducts(), 200)
  );
  document
    .getElementById("btn-export-products")
    .addEventListener("click", exportProductsCSV);

  // ========================
  // Load Data + Init
  // ========================
  try {
    const res = await fetch("../data.json");
    const data = await res.json();

    STATS = data.stats;
    ORDERS = data.orders;
    PRODUCTS = data.products;
    NOTIFICATIONS = data.notifications;

    SALES = generateMockSales(90);
    ordersCache = [...ORDERS];
    productsCache = [...PRODUCTS];

    updateKPIs();
    initSalesChart(30);
    renderOrders(1);
    renderProducts();
    renderNotifications();
  } catch (err) {
    console.error("Error loading data.json", err);
  }
});
