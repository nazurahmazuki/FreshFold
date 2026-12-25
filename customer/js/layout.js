/* Injects the shared logo area, navigation bar and footer on every page. */
(function () {
  const b = document.body.dataset.base || "",
    staff = document.body.dataset.staff || "#",
    p = document.body.dataset.page;
  const L = [
    ["index.html", "Home", "home"],
    ["about.html", "About", "about"],
    ["services.html", "Services", "services"],
    ["pricing.html", "Pricing", "pricing"],
    ["track.html", "Track Order", "track"],
    ["guide.html", "Laundry Guide", "guide"],
    ["contact.html", "Contact", "contact"],
  ];
  const items = L.map(
    (l) =>
      `<li class="nav-item"><a class="nav-link${l[2] === p ? " active" : ""}" ${l[2] === p ? 'aria-current="page" ' : ""}href="${b + l[0]}">${l[1]}</a></li>`,
  ).join("");
  document.body.insertAdjacentHTML(
    "afterbegin",
    `
<header class="container d-flex justify-content-between align-items-center py-3">
 <a href="${b}index.html" class="d-flex align-items-center gap-2 text-decoration-none"><img src="images/logo.svg" width="52" height="52" alt="FreshFold Laundry logo"></a>
 <div class="text-end"><div class="fw-semibold">FreshFold Laundry</div><div class="small text-secondary">Laundry pickup, delivery and order tracking</div></div>
</header>
<nav class="navbar navbar-expand-lg bg-body-secondary site-nav" aria-label="Main navigation"><div class="container">
 <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-controls="mainNav" aria-expanded="false" aria-label="Toggle navigation"><span class="navbar-toggler-icon"></span></button>
 <div class="collapse navbar-collapse" id="mainNav"><ul class="navbar-nav me-auto mb-2 mb-lg-0">${items}</ul><a class="btn btn-primary btn-sm px-3" href="${b}booking.html">Book Now</a></div>
</div></nav>`,
  );
  document.body.insertAdjacentHTML(
    "beforeend",
    `
<footer class="bg-body-secondary border-top mt-5 py-4 text-center small"><div class="container">
 <p class="mb-2">Email: <a href="mailto:hello@freshfold.my">hello@freshfold.my</a> | Hours: Mon–Sat, 8:00 am – 6:00 pm | Social media:
 <a class="ms-1" href="https://www.facebook.com/" target="_blank" rel="noopener" aria-label="Facebook"><i class="bi bi-facebook"></i></a>
 <a class="ms-1" href="https://www.instagram.com/" target="_blank" rel="noopener" aria-label="Instagram"><i class="bi bi-instagram"></i></a>
 <a class="ms-1" href="https://wa.me/60123456789" target="_blank" rel="noopener" aria-label="WhatsApp"><i class="bi bi-whatsapp"></i></a>
 | <a href="${staff}">Staff Login</a></p>
 <p class="mb-0 text-secondary">©FreshFold Laundry Sdn Bhd. All rights reserved.</p></div></footer>`,
  );
})();
