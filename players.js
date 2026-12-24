(function () {
  var players = [
    ["Spotify", "https://open.spotify.com/album/0lVwMRASpGWrJCCtenPFPc"],
    ["YouTube Music", "https://music.youtube.com/playlist?list=OLAK5uy_mhnuslnEWyZ1lkaDI1aQ2ET4T_gigiszw"],
    ["Deezer", "https://www.deezer.com/album/1173978342"],
    ["Apple Music", "https://music.apple.com/br/album/dub-de-romaria/6849727797"]
  ];
  var css = document.createElement("style");
  css.textContent =
    "dialog.ouvir-dlg{margin:auto;max-height:90vh;overflow:auto;background:#0E0D0B;color:#EDE6D6;border:1.5px solid rgba(237,230,214,.25);border-radius:6px;padding:28px 22px 20px;width:min(380px,92vw);text-align:center;font-family:'Big Shoulders Text',sans-serif}" +
    "dialog.ouvir-dlg::backdrop{background:rgba(0,0,0,.72)}" +
    ".ouvir-dlg h3{font-family:'Big Shoulders Display',Impact,sans-serif;font-weight:800;font-size:36px;line-height:1;margin:0 0 6px}" +
    ".ouvir-dlg p{margin:0 0 20px;color:#a49d8e;font-size:17px}" +
    ".ouvir-dlg a{display:block;color:#EDE6D6;text-decoration:none;font-weight:700;font-size:19px;letter-spacing:1.2px;text-transform:uppercase;border:1.5px solid rgba(237,230,214,.2);border-radius:3px;padding:14px;margin-top:10px}" +
    ".ouvir-dlg a:hover,.ouvir-dlg a:active{background:#EDE6D6;color:#0E0D0B}" +
    ".ouvir-dlg button{margin-top:18px;background:none;border:0;color:#a49d8e;font:inherit;font-size:16px;letter-spacing:1px;text-transform:uppercase;cursor:pointer}";
  document.head.appendChild(css);
  var d = document.createElement("dialog");
  d.className = "ouvir-dlg";
  var html = "<h3>Dub de Romaria</h3><p>Escolha onde ouvir</p>";
  players.forEach(function (p) {
    html += '<a href="' + p[1] + '" target="_blank" rel="noopener">' + p[0] + "</a>";
  });
  html += '<button type="button">Fechar</button>';
  d.innerHTML = html;
  document.body.appendChild(d);
  d.querySelector("button").addEventListener("click", function () { d.close(); });
  d.addEventListener("click", function (e) { if (e.target === d) d.close(); });
  document.querySelectorAll("[data-ouvir]").forEach(function (el) {
    el.addEventListener("click", function (e) {
      if (d.showModal) { e.preventDefault(); d.showModal(); }
    });
  });
})();
