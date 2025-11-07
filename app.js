// ===== HEADER / FOOTER =====
const navItems = [
  ["index.html", "Home"],
  ["concerts.html", "Concerts"],
  ["about.html", "About"],
  ["contact.html", "Contact"]
];

const headerHTML = `
<nav class="navbar navbar-expand-lg navbar-dark sticky-top shadow-sm">
  <div class="container">
    <a class="navbar-brand fw-bold" href="index.html">MACAN<span class="text-danger">LIVE</span></a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="mainNav">
      <ul class="navbar-nav ms-auto mb-2 mb-lg-0">
        ${navItems.map(([href, name]) => `<li class="nav-item"><a class="nav-link" href="${href}">${name}</a></li>`).join("")}
      </ul>
    </div>
  </div>
</nav>`;

const footerHTML = `
<footer class="py-4">
  <div class="container d-flex flex-wrap justify-content-between align-items-center small">
    <div>&copy; <span id="year"></span> MACANLIVE. Aida.</div>
    <div>
      ${["contact", "about"].map(p => `<a href="${p}.html" class="link-light text-decoration-none me-3 text-capitalize">${p}</a>`).join("")}
      <a href="#" class="link-light text-decoration-none" data-bs-toggle="modal" data-bs-target="#subscribeModal">Subscribe</a>
    </div>
  </div>
</footer>

<div class="modal fade" id="subscribeModal" tabindex="-1">
  <div class="modal-dialog"><div class="modal-content bg-dark text-light border-danger">
    <div class="modal-header border-danger"><h5>Subscribe to news</h5>
      <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
    </div>
    <div class="modal-body">
      <form id="subscribeForm">
        <input type="email" id="subEmail" class="form-control mb-3" placeholder="you@example.com" required>
        <button class="btn btn-primary w-100" type="submit">Subscribe</button>
      </form>
    </div>
  </div></div>
</div>`;

// ===== INIT =====
$(function () {
  $("#site-header").html(headerHTML);
  $("#site-footer").html(footerHTML);
  $("#year").text(new Date().getFullYear());

  $("#subscribeForm").on("submit", e => {
    e.preventDefault();
    const email = $("#subEmail").val().trim(),
      ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!ok) return $("#subEmail").addClass("is-invalid");
    $("#subEmail").removeClass("is-invalid");
    $("#subscribeForm").replaceWith('<div class="alert alert-success mb-0">Thanks for subscribing! 🎉</div>');
  });
});

// ===== SCROLL REVEAL =====
function onScrollReveal() {
  const winBottom = window.scrollY + window.innerHeight;
  $(".reveal").each(function () {
    if (winBottom > this.getBoundingClientRect().top + window.scrollY + 50)
      $(this).addClass("visible");
  });
}
$(window).on("scroll", onScrollReveal);
$(onScrollReveal);

// ===== COUNTDOWN =====
function attachCountdown() {
  const w = $("#countdown");
  if (!w.length) return;
  const eventDate = new Date("2026-01-15T20:00:00+05:00").getTime();
  const start = Date.now();
  const tick = () => {
    const diff = eventDate - Date.now(),
      total = Math.max(1, eventDate - start);
    const [d, h, m, s] = [
      Math.max(0, Math.floor(diff / 86400000)),
      Math.max(0, Math.floor((diff % 86400000) / 3600000)),
      Math.max(0, Math.floor((diff % 3600000) / 60000)),
      Math.max(0, Math.floor((diff % 60000) / 1000))
    ];
    ["days", "hours", "min", "sec"].forEach((x, i) =>
      $("#cd-" + x).text(String([d, h, m, s][i]).padStart(2, "0"))
    );
    $("#countdownBar").css("width", `${Math.min(100, ((Date.now() - start) / total) * 100)}%`);
  };
  setInterval(tick, 1000);
  tick();
}
$(attachCountdown);

// ===== AUDIO =====
function attachAudio() {
  const a = $("#bgAudio")[0];
  if (!a) return;
  a.volume = 0.2;
  const play = () => a.play().catch(() => { });
  play();
  document.addEventListener("click", play, { once: true });
  $("#audioToggle").on("click", function () {
    a.paused
      ? (a.play(), $(this).html('<i class="bi bi-pause-fill"></i>'))
      : (a.pause(), $(this).html('<i class="bi bi-music-note-beamed"></i>'));
  });
}
$(attachAudio);

// ===== HOVER MOMENTS =====
$(".moment").hover(
  function () { $(this).find(".overlay,.caption").stop(true, true).slideDown(150); },
  function () { $(this).find(".overlay,.caption").stop(true, true).slideUp(150); }
);

// ===== CONCERTS =====
const concerts = [
  { id: 1, city: "Astana", country: "Kazakhstan", venue: "Barys Arena", date: "2026-01-15", status: "upcoming" },
  { id: 2, city: "Almaty", country: "Kazakhstan", venue: "Almaty Arena", date: "2025-12-05", status: "upcoming" },
  { id: 3, city: "Moscow", country: "Russia", venue: "VTB Arena", date: "2025-08-10", status: "past" },
  { id: 4, city: "Dubai", country: "UAE", venue: "Coca-Cola Arena", date: "2026-03-02", status: "upcoming" },
  { id: 5, city: "Istanbul", country: "Turkey", venue: "Volkswagen Arena", date: "2025-04-20", status: "past" },
  { id: 6, city: "Tashkent", country: "Uzbekistan", venue: "Humo Arena", date: "2025-06-01", status: "past" }
];

function renderConcerts(list) {
  const w = $("#concertsGrid").empty(), today = new Date();
  if (!list.length)
    return w.html('<div class="text-center text-muted py-5">Nothing found.</div>');
  list.forEach((c, i) => {
    const d = new Date(c.date), up = d >= today && c.status === "upcoming";
    const badge = up ? "badge-upcoming" : "badge-soldout",
      label = up ? "Upcoming" : "SOLD OUT";
    const card = $(`
      <div class="col-md-6 col-lg-4 d-flex reveal">
        <div class="card shadow-sm flex-fill">
          <div class="card-body">
            <div class="d-flex justify-content-between align-items-start">
              <h5>${c.city}, ${c.country}</h5>
              <span class="badge ${badge}">${label}</span>
            </div>
            <p class="text-secondary">${c.venue}</p>
            <p><i class="bi bi-calendar-event"></i> ${d.toLocaleDateString()}</p>
            <button class="btn btn-outline-primary btn-sm buy-btn" data-id="${c.id}">
              <i class="bi bi-ticket-perforated"></i> Buy Ticket
            </button>
          </div>
        </div>
      </div>`).hide();
    w.append(card); card.delay(i * 100).fadeIn(250);
  });
  onScrollReveal();
}

function attachConcertsPage() {
  const g = $("#concertsGrid");
  if (!g.length) return;
  const tabs = $("[data-filter]"), s = $("#concertSearch");

  const filtered = () => {
    const a = tabs.filter(".active").data("filter") || "all", q = s.val()?.toLowerCase() || "";
    return concerts.filter(c =>
      (a === "all" || c.status === a) &&
      [c.city, c.country, c.venue].join(" ").toLowerCase().includes(q)
    ).sort((a, b) => new Date(a.date) - new Date(b.date));
  };

  const refresh = () => renderConcerts(filtered());
  tabs.on("click", function () { tabs.removeClass("active"); $(this).addClass("active"); refresh(); });
  let t = null; s.on("keyup", () => { clearTimeout(t); t = setTimeout(refresh, 200); });
  refresh();

  $(document).on("click", ".buy-btn", function () {
    const c = concerts.find(x => x.id == $(this).data("id")); if (!c) return;
    if (c.status === "past") {
      $("#soldOutCity").text(c.city);
      new bootstrap.Modal("#soldOutModal").show();
    } else {
      $("#buyCity").text(c.city);
      $("#buyDate").text(new Date(c.date).toLocaleDateString());
      new bootstrap.Modal("#buyModal").show();
    }
  });

  $("#buyForm").on("submit", e => {
    e.preventDefault();
    const name = $("#buyerName"), email = $("#buyerEmail"), qty = $("#ticketsQty");
    let ok = true;
    const emailOK = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.val().trim());
    [name, email, qty].forEach(i => i.removeClass("is-invalid"));

    if (!name.val().trim()) { name.addClass("is-invalid"); ok = false; }
    if (!emailOK) { email.addClass("is-invalid"); ok = false; }
    if (!qty.val() || qty.val() < 1) { qty.addClass("is-invalid"); ok = false; }

    if (!ok) return;

    $("#buyForm")[0].reset();
    $("#buyForm").hide();
    const msg = $('<div class="alert alert-success mt-2">Your tickets are reserved! ✅ Check your email for confirmation.</div>');
    $("#buyForm").after(msg);
    setTimeout(() => { msg.fadeOut(400, () => { msg.remove(); $("#buyForm").show(); }); }, 3000);
  });
}
$(attachConcertsPage);

// ===== CONTACT FORM =====
function attachContactPage() {
  const f = $("#contactForm");
  if (!f.length) return;
  f.on("submit", e => {
    e.preventDefault();
    const email = $("#email"), fields = f.find("input[required],textarea[required]");
    let ok = true;
    fields.each(function () {
      const val = $(this).val().trim();
      if (!val) { $(this).addClass("is-invalid"); ok = false; }
      else $(this).removeClass("is-invalid");
    });
    const emailOK = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.val().trim());
    if (!emailOK) { email.addClass("is-invalid"); ok = false; }
    if (!ok) return;
    f.after('<div class="alert alert-success mt-3">Message sent successfully!</div>');
    f.trigger("reset");
  });
}
$(attachContactPage);
