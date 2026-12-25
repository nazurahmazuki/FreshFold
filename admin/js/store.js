/* Shared demo data store using localStorage (customer and admin must be served from the same origin). */
const FF = {
  key: "ff_orders",
  seed() {
    return [
      {
        id: "FF1001",
        name: "Aina Sofea",
        phone: "012-345 6789",
        email: "aina@example.com",
        service: "Wash & Fold",
        method: "Pickup",
        address: "Hostel A, UMT",
        date: "2026-11-20",
        time: "10:00",
        notes: "",
        status: "Received",
        eta: "2026-11-22",
      },
      {
        id: "FF1002",
        name: "Daniel Lim",
        phone: "013-222 3344",
        email: "daniel@example.com",
        service: "Ironing only",
        method: "Delivery",
        address: "Apartment 5, Kuala Nerus",
        date: "2026-11-21",
        time: "14:00",
        notes: "",
        status: "Washing",
        eta: "2026-11-23",
      },
      {
        id: "FF1003",
        name: "Siti Aisyah",
        phone: "011-555 8899",
        email: "siti@example.com",
        service: "Dry Cleaning",
        method: "Self drop-off",
        address: "",
        date: "2026-11-18",
        time: "09:00",
        notes: "",
        status: "Ready",
        eta: "2026-11-20",
      },
    ];
  },
  all() {
    try {
      const d = JSON.parse(localStorage.getItem(this.key));
      if (d) return d;
    } catch (e) {}
    const s = this.seed();
    this.save(s);
    return s;
  },
  save(d) {
    try {
      localStorage.setItem(this.key, JSON.stringify(d));
    } catch (e) {}
  },
  nextId() {
    const n = this.all()
      .map((o) => +o.id.slice(2))
      .reduce((a, b) => Math.max(a, b), 1000);
    return "FF" + (n + 1);
  },
  fmt(d) {
    return d
      ? new Date(d).toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })
      : "-";
  },
  esc(s) {
    return String(s == null ? "" : s).replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  },
  badge(s) {
    const c =
      {
        Received: "secondary",
        Washing: "info",
        Ready: "warning",
        Delivered: "success",
      }[s] || "secondary";
    return `<span class="badge text-bg-${c}">${s}</span>`;
  },
};
