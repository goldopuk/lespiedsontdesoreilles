// Accueil, bloc Actualités : classe les cartes selon la date du jour du visiteur
// (à venir du plus proche au plus lointain, puis derniers événements passés du plus récent au plus ancien).
document.querySelectorAll(".home-news").forEach(function (box) {
  var upGrid = box.querySelector(".home-up-grid"), pastGrid = box.querySelector(".home-past-grid");
  if (!upGrid || !pastGrid) return;
  var now = new Date();
  var today = now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0") + "-" + String(now.getDate()).padStart(2, "0");
  var maxPast = parseInt(box.dataset.past, 10) || 3;
  var cards = Array.prototype.slice.call(box.querySelectorAll(".news-card[data-date]"));
  var up = cards.filter(function (c) { return c.dataset.date >= today; })
                .sort(function (a, b) { return a.dataset.date < b.dataset.date ? -1 : 1; });
  var past = cards.filter(function (c) { return c.dataset.date < today; })
                  .sort(function (a, b) { return a.dataset.date < b.dataset.date ? 1 : -1; });
  up.forEach(function (c) { upGrid.appendChild(c); });
  past.forEach(function (c, i) { pastGrid.appendChild(c); c.hidden = i >= maxPast; });
  box.querySelector(".home-up").hidden = upGrid.hidden = !up.length;
  box.querySelector(".home-past").hidden = pastGrid.hidden = !past.length;
});
