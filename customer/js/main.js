/* Page behaviour for the customer website. */
(function () {
  const $ = (id) => document.getElementById(id);
  const page = document.body.dataset.page;
  const STAGES = ["Received", "Washing", "Ready", "Delivered"],
    ICONS = ["bi-inbox", "bi-droplet", "bi-bag-check", "bi-truck"];
  const init = {
    pricing() {
      const calc = () => {
        const p = +$("svc").value,
          q = +$("qty").value,
          t = $("total");
        if (!p || q < 1) {
          t.className = "alert alert-warning text-center fw-semibold mt-3 mb-0";
          t.textContent = "Please select a service and enter a quantity.";
          return;
        }
        t.className = "alert alert-success text-center fw-semibold mt-3 mb-0";
        t.textContent = "Estimated total: RM " + (p * q).toFixed(2);
      };
      $("calc").onclick = calc;
      $("svc").onchange = calc;
      $("qty").oninput = calc;
    },
    booking() {
      const f = $("f"),
        a = $("a"),
        q = new URLSearchParams(location.search).get("service");
      if (q) $("sv").value = q;
      $("d").min = new Date().toISOString().slice(0, 10);
      const updateAddress = () => {
        const methods = [...document.querySelectorAll("[name=m]:checked")].map(
            (m) => m.value,
          ),
          needsAddress = methods.some(
            (m) => m === "Pickup" || m === "Delivery",
          );
        $("m1").setCustomValidity(
          methods.length ? "" : "Please choose at least one collection method.",
        );
        $("mError").classList.toggle("d-none", !!methods.length);
        $("mError").classList.toggle("d-block", !methods.length);
        a.required = needsAddress;
        a.disabled = !needsAddress;
        if (!needsAddress) a.value = "";
      };
      document
        .querySelectorAll("[name=m]")
        .forEach((m) => (m.onchange = updateAddress));
      updateAddress();
      f.onsubmit = (e) => {
        e.preventDefault();
        f.classList.add("was-validated");
        if (!f.checkValidity()) return;
        const m = [...document.querySelectorAll("[name=m]:checked")]
            .map((m) => m.value)
            .join(", "),
          eta = new Date($("d").value);
        eta.setDate(eta.getDate() + 2);
        const id = FF.nextId(),
          o = FF.all();
        o.push({
          id,
          name: $("n").value,
          phone: $("ph").value,
          email: $("em").value,
          service: $("sv").value,
          method: m,
          address: a.value,
          date: $("d").value,
          time: $("t").value,
          notes: $("no").value,
          status: "Received",
          eta: eta.toISOString().slice(0, 10),
        });
        FF.save(o);
        f.reset();
        f.classList.remove("was-validated");
        a.disabled = false;
        a.required = true;
        const d = $("done");
        d.classList.remove("d-none");
        d.innerHTML =
          '<i class="bi bi-check-circle"></i> Booking submitted. Your order number is <strong>' +
          id +
          '</strong>. You can check progress on the <a class="alert-link" href="track.html">Track Order</a> page.';
        window.scrollTo({ top: 0, behavior: "smooth" });
      };
    },
    track() {
      $("f").onsubmit = (e) => {
        e.preventDefault();
        const o = FF.all().find(
          (x) => x.id.toLowerCase() === $("no").value.trim().toLowerCase(),
        );
        if (!o) {
          $("err").classList.remove("d-none");
          $("res").classList.add("d-none");
          return;
        }
        $("err").classList.add("d-none");
        $("res").classList.remove("d-none");
        const i = STAGES.indexOf(o.status);
        $("st").innerHTML = STAGES.map(
          (s, k) =>
            `<div class="st${k <= i ? " done" : ""}"><div class="dot"><i class="bi ${ICONS[k]}"></i></div>${s}</div>`,
        ).join("");
        const row = (a, b) =>
          `<li class="list-group-item bg-transparent d-flex justify-content-between"><span>${a}</span><strong>${FF.esc(b)}</strong></li>`;
        $("inf").innerHTML =
          row("Service", o.service) +
          row("Pickup date", FF.fmt(o.date)) +
          row("Estimated completion", FF.fmt(o.eta));
      };
    },
    guide() {
      /* Optional YouTube embed: put a video ID in data-video-id on #videoBox. */
      const box = $("videoBox"),
        id = box.dataset.videoId;
      if (id)
        box.innerHTML =
          '<div class="ratio ratio-16x9"><iframe src="https://www.youtube-nocookie.com/embed/' +
          encodeURIComponent(id) +
          '" title="How to sort your laundry" loading="lazy" allowfullscreen></iframe></div>';
    },
  };
  if (init[page]) init[page]();
})();
