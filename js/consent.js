// ===== CONFIGURAÇÃO: ID de medição do Google Analytics 4 (ex.: "G-ABC123XYZ") =====
// Enquanto estiver vazio, nenhum script do Google é carregado e o aviso não aparece.
var GA_ID = "G-PS0N6DX5XZ";
// ====================================================================================
// Consentimento (LGPD): o Google Analytics só é carregado depois que a pessoa aceita.
// "Recusar" tem o mesmo peso visual de "Aceitar". A escolha fica salva no navegador
// por 12 meses e pode ser alterada a qualquer momento em "Preferências de cookies".
// Para ver o aviso sem ID configurado (só visualização, nada é salvo): ?cookies=preview
(function(){
 var KEY = "cookie-consent", MAX_AGE = 365 * 24 * 3600 * 1000;
 var preview = /[?&]cookies=preview\b/.test(location.search);
 if (!GA_ID && !preview) return;

 function read(){
  try {var c = JSON.parse(localStorage.getItem(KEY)); if (c && Date.now() - c.t < MAX_AGE) return c.v;} catch(e){}
  return null;
 }
 function save(v){try {localStorage.setItem(KEY, JSON.stringify({v: v, t: Date.now()}));} catch(e){}}

 var loaded = false;
 function loadGA(){
  if (loaded || !GA_ID) return; loaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function(){window.dataLayer.push(arguments);};
  gtag("consent", "default", {analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied"});
  gtag("js", new Date());
  gtag("config", GA_ID, {allow_google_signals: false, allow_ad_personalization_signals: false});
  var s = document.createElement("script"); s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(GA_ID);
  document.head.appendChild(s);
 }
 function clearGA(){
  // Apaga os cookies _ga/_ga_* em todas as variações de domínio.
  var host = location.hostname.split("."), doms = [""];
  for (var i = 0; i < host.length - 1; i++) doms.push("; domain=." + host.slice(i).join("."));
  document.cookie.split(";").forEach(function(c){
   var n = c.split("=")[0].trim();
   if (/^_ga/.test(n)) doms.forEach(function(d){document.cookie = n + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/" + d;});
  });
 }

 var css = ".ck-bar{position:fixed;left:12px;right:12px;bottom:12px;z-index:60;max-width:470px;background:#fff;color:#6A5458;border:1px solid #EDE2DF;border-radius:14px;padding:12px 14px;box-shadow:0 10px 30px -18px rgba(58,14,26,.45);font-family:'Plus Jakarta Sans',system-ui,sans-serif;display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px}"
 + ".ck-bar p{margin:0;flex:1 1 230px;font-size:13px;line-height:1.5}"
 + ".ck-bar a{color:#7A2638}.ck-row{display:flex;gap:8px;flex:none}"
 + ".ck-row button{font:inherit;font-size:13px;font-weight:600;min-height:36px;padding:6px 16px;border-radius:999px;cursor:pointer;border:1px solid #DCCDCB;background:#fff;color:#3A0E1A;transition:background .2s,border-color .2s}"
 + ".ck-row button:hover{background:#F6E9EC;border-color:#C98E9D}"
 + ".ck-row button:focus-visible{outline:3px solid #7A2638;outline-offset:2px}"
 + ".ck-prefs{background:none;border:0;padding:0;font:inherit;color:#7A2638;text-decoration:underline;cursor:pointer}"
 + "@media (min-width:640px){.ck-bar{left:20px;right:auto;bottom:20px}}";
 var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

 var bar;
 function hide(){if (bar) {bar.remove(); bar = null;}}
 function show(){
  if (bar) return;
  bar = document.createElement("div");
  bar.className = "ck-bar"; bar.setAttribute("role", "region"); bar.setAttribute("aria-label", "Aviso de cookies");
  bar.innerHTML = '<p>Usamos cookies do Google Analytics, só com a sua permissão, para melhorar o site. <a href="/politica-de-privacidade#cookies">Saiba mais</a></p>'
   + '<div class="ck-row"><button type="button" data-v="denied">Recusar</button><button type="button" data-v="granted">Aceitar</button></div>';
  bar.querySelectorAll("button").forEach(function(b){b.addEventListener("click", function(){choose(b.getAttribute("data-v"));});});
  document.body.appendChild(bar);
 }
 function choose(v){
  hide();
  if (preview && !GA_ID) return; // visualização: não salva nada
  var before = read(); save(v);
  if (v === "granted") loadGA();
  else {clearGA(); if (before === "granted" && loaded) location.reload();}
 }

 document.querySelectorAll(".js-cookie-prefs-alt").forEach(function(s){s.hidden = true;});
 document.querySelectorAll(".js-cookie-prefs").forEach(function(b){
  b.hidden = false;
  b.addEventListener("click", function(){hide(); show(); bar.querySelector("button").focus();});
 });

 var c = read();
 if (preview || c === null) show();
 else if (c === "granted") loadGA();
 else clearGA();
})();
