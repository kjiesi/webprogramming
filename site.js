// ===== EDIT YOUR DETAILS HERE =====
const SITE = {
  title: "The Architectural Evolution, Empirical Scaling Dynamics, and Governance Frameworks of Contemporary Artificial Intelligence: A Systematic Synthesis",
  name: "柯潔思", id: "25101314", email: "s25101314@stu.edu.tw",
  abstract: [
    "This project aims to examine the architectural, economic, and societal impacts of contemporary Artificial Intelligence (AI) systems across global industries. The purpose of the study is to highlight the technical mechanisms driving modern foundation models and the systemic challenges resulting from their widespread deployment. The study uses peer-reviewed articles, technical system reports, and standardized benchmark statistics to analyze the scaling dynamics, operational capabilities, and socio-technical risks of modern AI.",
    "The study found that exponential increases in computing power, massive digital datasets, and Transformer-based neural architectures enable models to match or exceed human performance in complex cognitive, scientific, and software engineering tasks. However, the rapid adoption and unverified deployment of frontier AI systems contribute to critical challenges such as stochastic hallucinations, algorithmic opacity, massive energy and water consumption, and workforce displacement. These issues negatively affect information reliability, environmental sustainability, and socio-economic stability if left ungoverned."
  ],
  keywords: "artificial intelligence · foundation models · scaling laws · mechanistic interpretability · algorithmic opacity · AI governance"
};

// ===== THE SIX BUTTONS =====
const PAGES = [
  ["hyperlink.html", "Hyperlink"],
  ["fullpaper.docx", "Full paper"],
  ["video.html", "Video"],
  ["slids.html", "Slides"],
  ["questions.html", "Questions"],
  ["link of web.html", "Project web link"]
];

// ===== BUILD THE TOP OF EVERY PAGE =====
(function () {
  var cur = decodeURIComponent(location.pathname.split("/").pop());
  var nav = PAGES.map(function (p) {
    return '<a href="' + encodeURI(p[0]) + '"' + (p[0] === cur ? ' class="on"' : "") + ">" + p[1] + "</a>";
  }).join("");
  var abs = SITE.abstract.map(function (t) { return "<p>" + t + "</p>"; }).join("");
  var hero = document.body.hasAttribute("data-home")
    ? '<div class="viz" data-viz="net" role="img" aria-label="Animated neural network with signals traveling between layers"></div>' : "";
  document.getElementById("top").innerHTML =
    '<header class="sheet">' +
    '<p class="kicker"><i></i>system online // research synthesis 2012–2026</p>' +
    '<h1><a href="index.html">' + SITE.title + "</a></h1>" + hero + '<div class="strip"></div>' +
    '<div class="block"><div><small>author</small><b>' + SITE.name + "</b></div>" +
    "<div><small>student id</small><b>" + SITE.id + "</b></div>" +
    "<div><small>contact</small><b>" + SITE.email + "</b></div></div>" +
    '<section class="abs"><h2>ABSTRACT</h2>' + abs + '<p class="kw">' + SITE.keywords + "</p></section>" +
    '<nav aria-label="Project resources">' + nav + "</nav></header>";
})();

// ===== ANIMATIONS (built from code, no image files needed) =====
var VIZ = {
  net: function () {
    var X = [90, 250, 410, 570], N = [3, 5, 5, 2], P = [], s = "", i, j, k;
    for (i = 0; i < 4; i++) { P[i] = []; for (j = 0; j < N[i]; j++) P[i].push([X[i], 130 + (j - (N[i] - 1) / 2) * 46]); }
    for (i = 0; i < 3; i++) for (j = 0; j < N[i]; j++) for (k = 0; k < N[i + 1]; k++) {
      var a = P[i][j], b = P[i + 1][k];
      s += '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" stroke="rgba(0,240,255,.22)"/>';
      if ((j + k) % 2 === 0) s += '<circle r="3.5" fill="#ff2bd6"><animateMotion dur="2.4s" begin="' + ((i * .8 + j * .3 + k * .2) % 2.4).toFixed(1) + 's" repeatCount="indefinite" path="M' + a[0] + " " + a[1] + " L" + b[0] + " " + b[1] + '"/></circle>';
    }
    for (i = 0; i < 4; i++) for (j = 0; j < N[i]; j++)
      s += '<circle class="n" cx="' + P[i][j][0] + '" cy="' + P[i][j][1] + '" r="9" fill="#03060f" stroke="#00f0ff" stroke-width="2" style="animation-delay:' + (i * .6) + 's"/>';
    s += '<text x="20" y="24">input</text><text x="530" y="24">output</text>';
    return '<svg viewBox="0 0 640 260">' + s + "</svg>";
  },
  scaling: function () {
    var s = '<path d="M60 20V220H610" stroke="#cfe8ff" fill="none"/><text x="68" y="18">loss (log)</text><text x="500" y="240">compute (log)</text>', i;
    var j = [6, -8, 5, -4, 9, -6, 3, -9, 6, -3, 5, -5];
    s += '<path class="draw" pathLength="1" d="M60 50L600 200"/>';
    for (i = 0; i < 12; i++) s += '<circle class="dot" cx="' + (60 + i * 49) + '" cy="' + (50 + i * 13.6 + j[i]) + '" r="4" style="animation-delay:' + (i * .25) + 's"/>';
    return '<svg viewBox="0 0 640 250">' + s + "</svg>";
  },
  attention: function () {
    var s = "", seed = 7, i, j, v;
    function r() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    for (i = 0; i < 8; i++) for (j = 0; j < 8; j++) {
      v = Math.pow(r(), 2.5);
      s += '<rect x="' + (208 + j * 28) + '" y="' + (34 + i * 28) + '" width="25" height="25" fill="#00f0ff" fill-opacity="' + (.08 + v * .85).toFixed(2) + '" stroke="rgba(0,240,255,.3)"/>';
    }
    s += '<rect x="205" width="232" height="30" fill="none" stroke="#ff2bd6" stroke-width="2.5"><animate attributeName="y" values="32;60;88;116;144;172;200;228" dur="6.4s" calcMode="discrete" repeatCount="indefinite"/></rect>';
    s += '<text x="150" y="20">self-attention: each token weighs every other token</text>';
    return '<svg viewBox="0 0 640 275">' + s + "</svg>";
  },
  moe: function () {
    var s = "", i, k, v, l;
    for (i = 0; i < 6; i++) {
      var y = 30 + i * 44, fills = [], lines = [];
      for (k = 0; k < 6; k++) {
        var on = (k === i || (k + 2) % 6 === i);
        fills.push(on ? "rgba(0,240,255,.35)" : "#03060f");
        lines.push(on ? "#ff2bd6" : "rgba(0,240,255,.15)");
      }
      s += '<line x1="280" y1="135" x2="470" y2="' + (y + 15) + '" stroke-width="2" stroke="#ff2bd6"><animate attributeName="stroke" values="' + lines.join(";") + '" dur="6s" calcMode="discrete" repeatCount="indefinite"/></line>';
      s += '<rect x="470" y="' + y + '" width="130" height="30" stroke="#00f0ff" fill="#03060f"><animate attributeName="fill" values="' + fills.join(";") + '" dur="6s" calcMode="discrete" repeatCount="indefinite"/></rect><text x="500" y="' + (y + 20) + '">expert ' + (i + 1) + "</text>";
    }
    s += '<rect x="20" y="120" width="80" height="30" fill="#00f0ff"/><text x="38" y="140" style="fill:#03060f">token</text>';
    s += '<line x1="100" y1="135" x2="248" y2="135" stroke="rgba(0,240,255,.4)"/>';
    s += '<circle cx="280" cy="135" r="32" fill="#03060f" stroke="#ff2bd6" stroke-width="3"/><text x="260" y="139" style="fill:#ff2bd6">router</text>';
    s += '<circle r="6" fill="#ff2bd6"><animateMotion dur="1s" repeatCount="indefinite" path="M100 135 L248 135"/></circle>';
    return '<svg viewBox="0 0 640 275">' + s + "</svg>";
  }
};
function mountViz(root) {
  (root || document).querySelectorAll("[data-viz]").forEach(function (el) { el.innerHTML = VIZ[el.dataset.viz](); });
}
mountViz();

// count-up numbers on the stat cards
document.querySelectorAll("[data-n]").forEach(function (el) {
  var n = +el.dataset.n, sfx = el.dataset.s, t = 0;
  var iv = setInterval(function () { t++; el.textContent = Math.round(n * t / 30) + sfx; if (t >= 30) clearInterval(iv); }, 40);
});