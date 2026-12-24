(function () {
  function close(modal) {
    modal.querySelector(".vmodal-frame").innerHTML = "";
    modal.hidden = true;
    document.body.classList.remove("vmodal-open");
  }
  function open(id, title, start) {
    var modal = document.getElementById("vmodal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "vmodal";
      modal.className = "vmodal";
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");
      modal.innerHTML = '<div class="vmodal-box"><button type="button" class="vmodal-close" aria-label="Close video">&times;</button><div class="vmodal-frame"></div></div>';
      document.body.appendChild(modal);
      modal.addEventListener("click", function (e) {
        if (e.target === modal || e.target.classList.contains("vmodal-close")) close(modal);
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && !modal.hidden) close(modal);
      });
    }
    var frame = document.createElement("iframe");
    frame.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(id) + "?autoplay=1&rel=0" + (start ? "&start=" + encodeURIComponent(start) : "");
    frame.title = title || "Video";
    frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    frame.allowFullscreen = true;
    modal.querySelector(".vmodal-frame").appendChild(frame);
    modal.hidden = false;
    document.body.classList.add("vmodal-open");
    modal.querySelector(".vmodal-close").focus();
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest("a.vthumb");
    if (!a) return;
    e.preventDefault();
    open(a.getAttribute("data-video"), a.getAttribute("data-title"), a.getAttribute("data-start"));
  });
})();
