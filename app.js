/* ASOM store — order links */
(function () {
  var PHONE = "201111272529"; // 01111272529

  function wa(text) {
    return "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(text);
  }

  function wire(card) {
    var product = card.getAttribute("data-product") || "";
    var orderBtn = card.querySelector("[data-order]");
    var mainImg = card.querySelector(".main-img");
    var colours = Array.prototype.slice.call(card.querySelectorAll(".swatch"));
    var sizes = Array.prototype.slice.call(card.querySelectorAll(".size"));

    function active(list, attr) {
      var el = list.filter(function (b) { return b.classList.contains("is-active"); })[0];
      return el ? (el.getAttribute(attr) || el.textContent.trim()) : "";
    }

    function refresh() {
      if (!orderBtn) return;
      var colour = active(colours, "data-colour");
      var size = active(sizes, null);
      var msg = "أهلاً ASOM 👋\nعايز أطلب: " + product;
      if (colour) msg += "\nاللون: " + colour;
      if (size) msg += "\nالمقاس: " + size;
      orderBtn.setAttribute("href", wa(msg));
    }

    colours.forEach(function (btn) {
      btn.addEventListener("click", function () {
        colours.forEach(function (b) {
          b.classList.remove("is-active");
          b.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("is-active");
        btn.setAttribute("aria-pressed", "true");
        var img = btn.getAttribute("data-img");
        if (img && mainImg) {
          mainImg.src = img;
          var name = btn.getAttribute("data-colour") || "";
          mainImg.alt = "موديل لابس " + product + " " + name + " من ASOM";
        }
        refresh();
      });
    });

    sizes.forEach(function (btn) {
      btn.addEventListener("click", function () {
        sizes.forEach(function (b) {
          b.classList.remove("is-active");
          b.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("is-active");
        btn.setAttribute("aria-pressed", "true");
        refresh();
      });
    });

    refresh();
  }

  Array.prototype.forEach.call(document.querySelectorAll(".card"), wire);

  var generic = wa("أهلاً ASOM 👋 عايز أستفسر عن القطع المتاحة.");
  Array.prototype.forEach.call(document.querySelectorAll("[data-order-generic]"), function (a) {
    a.setAttribute("href", generic);
  });

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
