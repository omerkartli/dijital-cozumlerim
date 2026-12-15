// Blogun küçük yardımcıları. Dışarıya hiçbir istek atmaz, takip yapmaz.

(function () {
  "use strict";

  // ── Gece modu ───────────────────────────────────────────────
  // Seçim yalnızca bu tarayıcıda saklanır. Seçim yoksa telefonun/bilgisayarın
  // kendi ayarı geçerli olur.
  var kok = document.documentElement;
  var dugme = document.getElementById("temaDugme");
  var sistemGece = window.matchMedia("(prefers-color-scheme: dark)");

  function geceMi() {
    var t = kok.dataset.tema;
    return t ? t === "gece" : sistemGece.matches;
  }

  if (dugme) {
    dugme.addEventListener("click", function () {
      var yeni = geceMi() ? "gunduz" : "gece";
      kok.dataset.tema = yeni;
      try { localStorage.setItem("tema", yeni); } catch (e) {}
    });
  }

  var metin = document.querySelector(".yazi .metin");
  if (!metin) return;

  // ── Fotoğraf altyazıları ────────────────────────────────────
  // Markdown'da ![açıklama](/resimler/foto.jpg "Altyazı") yazılırsa
  // tırnak içindeki kısım fotoğrafın altına yazılır.
  metin.querySelectorAll("p > img:only-child[title]").forEach(function (img) {
    var p = img.parentElement;
    var fig = document.createElement("figure");
    var cap = document.createElement("figcaption");
    cap.textContent = img.title;
    img.removeAttribute("title");
    fig.appendChild(img);
    fig.appendChild(cap);
    p.replaceWith(fig);
  });

  metin.querySelectorAll("img").forEach(function (img) {
    img.loading = "lazy";
    img.decoding = "async";
  });

  // ── Fotoğrafı büyütme ───────────────────────────────────────
  var acik = null;
  function kapat() {
    if (acik) { acik.remove(); acik = null; }
  }
  metin.addEventListener("click", function (e) {
    var img = e.target.closest("img");
    if (!img) return;
    var kutu = document.createElement("div");
    kutu.className = "buyutec";
    kutu.setAttribute("role", "dialog");
    kutu.setAttribute("aria-label", "Büyütülmüş fotoğraf");
    var buyuk = document.createElement("img");
    buyuk.src = img.currentSrc || img.src;
    buyuk.alt = img.alt;
    kutu.appendChild(buyuk);
    kutu.addEventListener("click", kapat);
    document.body.appendChild(kutu);
    acik = kutu;
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") kapat();
  });

  // ── Okuma ilerleme çubuğu ───────────────────────────────────
  var cubuk = document.createElement("div");
  cubuk.className = "okuma-cubugu";
  cubuk.setAttribute("aria-hidden", "true");
  document.body.appendChild(cubuk);
  var bekliyor = false;
  function guncelle() {
    bekliyor = false;
    var r = metin.getBoundingClientRect();
    var toplam = r.height - window.innerHeight * 0.6;
    var oran = toplam > 0 ? Math.min(1, Math.max(0, -r.top / toplam)) : 1;
    cubuk.style.transform = "scaleX(" + oran + ")";
  }
  window.addEventListener("scroll", function () {
    if (!bekliyor) { bekliyor = true; requestAnimationFrame(guncelle); }
  }, { passive: true });
  guncelle();
})();
