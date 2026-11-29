// ===== CONFIGURAÇÃO: número da Dra. (DDI+DDD+número, só dígitos) =====
var WHATSAPP = "5585988110125";
var MSG = "Olá! Vim pelo site e gostaria de agendar uma consulta.";
// ======================================================================
// Os links já funcionam sem JavaScript (href fixo no HTML). Aqui eles só
// ganham a mensagem específica da área escolhida (data-area).
function waLink(msg){return "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(msg);}
document.querySelectorAll(".js-wa").forEach(function(a){
 var area = a.getAttribute("data-area");
 a.href = waLink(area ? "Olá! Vim pelo site e gostaria de agendar uma consulta sobre " + area + "." : MSG);
});

// Medição de conversões: cada clique em CTA vira um evento.
// Só é enviado ao Google Analytics se a pessoa aceitou os cookies (ver consent.js);
// sem consentimento, window.gtag não existe e nada sai do navegador.
document.querySelectorAll("[data-cta]").forEach(function(a){
 a.addEventListener("click", function(){
  if (typeof window.gtag !== "function") return;
  var tel = a.getAttribute("href").indexOf("tel:") === 0;
  window.gtag("event", tel ? "phone_click" : "whatsapp_click", {cta_location: a.getAttribute("data-cta"), cta_area: a.getAttribute("data-area") || "", transport_type: "beacon"});
 });
});

// Header + menu mobile
var hdr = document.getElementById("hdr"), links = document.getElementById("links"), burger = document.getElementById("burger");
addEventListener("scroll", function(){hdr.classList.toggle("scrolled", scrollY > 10);}, {passive:true});
function closeMenu(){links.classList.remove("open"); burger.setAttribute("aria-expanded","false"); burger.setAttribute("aria-label","Abrir menu");}
burger.addEventListener("click", function(){
 var o = links.classList.toggle("open");
 burger.setAttribute("aria-expanded", o);
 burger.setAttribute("aria-label", o ? "Fechar menu" : "Abrir menu");
});
links.querySelectorAll("a").forEach(function(a){a.addEventListener("click", closeMenu);});
addEventListener("keydown", function(e){if(e.key === "Escape" && links.classList.contains("open")){closeMenu(); burger.focus();}});

// Animação ao rolar
if ("IntersectionObserver" in window) {
 var io = new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in"); io.unobserve(e.target);}});}, {threshold:.12});
 document.querySelectorAll(".reveal").forEach(function(el){io.observe(el);});
} else {
 document.querySelectorAll(".reveal").forEach(function(el){el.classList.add("in");});
}

// Abas (padrão WAI-ARIA: clique, setas, Home/End)
var tabs = [].slice.call(document.querySelectorAll('#tabs [role="tab"]'));
function showTab(tab, focus){
 tabs.forEach(function(b){
  var on = b === tab, p = document.getElementById(b.getAttribute("aria-controls"));
  b.setAttribute("aria-selected", on);
  b.tabIndex = on ? 0 : -1;
  p.hidden = !on;
  if (on) {p.classList.remove("fade"); void p.offsetWidth; p.classList.add("fade");}
 });
 if (focus) tab.focus();
}
tabs.forEach(function(b, i){
 b.addEventListener("click", function(){showTab(b);});
 b.addEventListener("keydown", function(e){
  var n = null, L = tabs.length;
  if (e.key === "ArrowRight") n = tabs[(i + 1) % L];
  else if (e.key === "ArrowLeft") n = tabs[(i - 1 + L) % L];
  else if (e.key === "Home") n = tabs[0];
  else if (e.key === "End") n = tabs[L - 1];
  if (n) {e.preventDefault(); showTab(n, true);}
 });
});

// IMC (calculado só no navegador)
var peso = document.getElementById("peso"), alt = document.getElementById("alt"), out = document.getElementById("imc"), lab = document.getElementById("imcL");
function calc(){
 var kg = parseFloat(String(peso.value).replace(",", ".")), cm = parseFloat(String(alt.value).replace(",", "."));
 var txt = "Preencha os campos", bg = "#E9EEF5", fg = "#34445A", v = "—";
 if (kg > 0 && kg <= 400 && cm >= 50 && cm <= 250) {
  var x = kg / Math.pow(cm / 100, 2); v = x.toFixed(1).replace(".", ",");
  if (x < 18.5) {txt = "Abaixo do peso"; bg = "#E4ECF7"; fg = "#1F4A7A";}
  else if (x < 25) {txt = "Peso adequado"; bg = "#DDF0E6"; fg = "#1E5B3A";}
  else if (x < 30) {txt = "Sobrepeso"; bg = "#FBEFD6"; fg = "#7A4E0B";}
  else {txt = "Obesidade"; bg = "#FBE3D6"; fg = "#8A3410";}
 } else if (peso.value && alt.value) {
  txt = "Confira os valores";
 }
 out.textContent = v; lab.textContent = txt; lab.style.background = bg; lab.style.color = fg;
}
peso.addEventListener("input", calc); alt.addEventListener("input", calc);

// FAQ (acordeão; o conteúdo já está no HTML para buscadores e leitores de tela)
var qas = document.querySelectorAll("#faqList .qa");
qas.forEach(function(qa){
 var b = qa.querySelector("button");
 b.addEventListener("click", function(){
  var o = !qa.classList.contains("open");
  qas.forEach(function(x){x.classList.remove("open"); x.querySelector("button").setAttribute("aria-expanded","false");});
  if (o) {qa.classList.add("open"); b.setAttribute("aria-expanded","true");}
 });
});
