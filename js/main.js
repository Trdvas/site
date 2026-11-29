// ===== CONFIGURAÇÃO: troque pelo número da Dra. (DDI+DDD+número, só dígitos) =====
var WHATSAPP = "5585988110125";
var MSG = "Olá! Vim pelo site e gostaria de agendar uma consulta.";
// ==============================================================================
var waLink = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(MSG);
document.querySelectorAll(".js-wa").forEach(function(a){a.href = waLink;});

var CK = '<svg class="ck" aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="STROKE" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}

// Header + menu mobile
var hdr=document.getElementById("hdr"), links=document.getElementById("links"), burger=document.getElementById("burger");
addEventListener("scroll",function(){hdr.classList.toggle("scrolled",scrollY>10);},{passive:true});
burger.addEventListener("click",function(){var o=links.classList.toggle("open");burger.setAttribute("aria-expanded",o);});
links.querySelectorAll("a").forEach(function(a){a.addEventListener("click",function(){links.classList.remove("open");burger.setAttribute("aria-expanded","false");});});

// Animação ao rolar
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}});},{threshold:.12});
document.querySelectorAll(".reveal").forEach(function(el){io.observe(el);});

// Abas
var TABS=[
 {id:"diabetes",label:"Diabetes",title:"Diabetes e pré-diabetes",text:"Controle da glicemia com metas realistas, ajuste de medicações e orientação prática para alimentação e atividade física, sempre pensando na prevenção de complicações.",items:["Glicemia ou hemoglobina glicada alteradas nos exames","Sede e vontade de urinar com frequência","Diagnóstico recente e dúvidas sobre o tratamento","Dificuldade em manter o diabetes controlado"]},
 {id:"tireoide",label:"Tireoide",title:"Doenças da tireoide",text:"Avaliação de hipotireoidismo, hipertireoidismo e nódulos, com interpretação cuidadosa de exames e ultrassom e ajuste fino da medicação.",items:["Cansaço persistente, sono e lentidão","Palpitações, ansiedade ou perda de peso sem explicação","Nódulo encontrado em ultrassom","TSH ou T4 alterados"]},
 {id:"peso",label:"Obesidade e peso",title:"Obesidade e controle de peso",text:"Tratamento da obesidade como doença crônica: investigação de causas, plano individual e, quando indicado, medicações modernas com acompanhamento próximo.",items:["Dificuldade em perder peso apesar das tentativas","Efeito sanfona","Gordura abdominal e alterações de colesterol","Interesse em tratamento com acompanhamento médico"]},
 {id:"hormonios",label:"Saúde hormonal",title:"Saúde hormonal feminina e masculina",text:"Investigação e tratamento de alterações hormonais em diferentes fases da vida, incluindo síndrome dos ovários policísticos, menopausa e baixa testosterona.",items:["Ciclos irregulares ou acne e pelos em excesso","Sintomas da menopausa","Queda de libido e de energia","Exames hormonais alterados"]},
 {id:"metab",label:"Metabolismo",title:"Colesterol, osteoporose e metabolismo",text:"Prevenção e tratamento de dislipidemias, osteoporose e outras alterações metabólicas que afetam a saúde a longo prazo.",items:["Colesterol ou triglicerídeos altos","Densitometria com perda de massa óssea","Vitamina D baixa","Histórico familiar de doenças metabólicas"]}
];
var tabsEl=document.getElementById("tabs"), panel=document.getElementById("panel");
function showTab(id){
 TABS.forEach(function(t){document.getElementById("tab-"+t.id).setAttribute("aria-selected",t.id===id);});
 var t=TABS.find(function(x){return x.id===id;});
 document.getElementById("pTitle").textContent=t.title;
 document.getElementById("pText").textContent=t.text;
 document.getElementById("pItems").innerHTML=t.items.map(function(s){return '<div class="sign">'+CK.replace("STROKE","#1F4E8C")+'<span>'+esc(s)+'</span></div>';}).join("");
 panel.classList.remove("fade");void panel.offsetWidth;panel.classList.add("fade");
}
TABS.forEach(function(t){var b=document.createElement("button");b.className="tab";b.id="tab-"+t.id;b.setAttribute("role","tab");b.textContent=t.label;b.onclick=function(){showTab(t.id);};tabsEl.appendChild(b);});
showTab("diabetes");

// IMC
var peso=document.getElementById("peso"), alt=document.getElementById("alt"), out=document.getElementById("imc"), lab=document.getElementById("imcL");
function calc(){
 var kg=parseFloat(peso.value), cm=parseFloat(alt.value);
 var txt="Preencha os campos", bg="#E9EEF5", fg="#34445A", v="—";
 if(kg>0&&cm>50){var x=kg/Math.pow(cm/100,2);v=x.toFixed(1).replace(".",",");
  if(x<18.5){txt="Abaixo do peso";bg="#E4ECF7";fg="#1F4A7A";}
  else if(x<25){txt="Peso adequado";bg="#DDF0E6";fg="#1E5B3A";}
  else if(x<30){txt="Sobrepeso";bg="#FBEFD6";fg="#7A4E0B";}
  else{txt="Obesidade";bg="#FBE3D6";fg="#8A3410";}}
 out.textContent=v;lab.textContent=txt;lab.style.background=bg;lab.style.color=fg;
}
peso.addEventListener("input",calc);alt.addEventListener("input",calc);

// FAQ
var FAQ=[
 ["Preciso de pedido médico para agendar?","Não. Você pode agendar diretamente. Se tiver exames recentes ou relatórios de outros médicos, leve-os para a consulta."],
 ["A consulta online tem a mesma validade?","Sim. A telemedicina é regulamentada pelo CFM. Receitas e pedidos de exame são emitidos com assinatura digital. Em alguns casos, pode ser indicada uma avaliação presencial."],
 ["Vocês atendem convênio?","O atendimento é particular. Emitimos recibo e relatório para você solicitar reembolso ao seu plano de saúde, conforme as regras do seu contrato."],
 ["Qual é o valor da consulta?","Os valores e as condições de cada modalidade de atendimento são informados pelo WhatsApp, junto com os horários disponíveis. É só tocar em \"Agendar pelo WhatsApp\" que a equipe responde com tudo o que você precisa."],
 ["Quanto tempo dura a consulta?","A primeira consulta dura em média 50 minutos, para que haja tempo de ouvir sua história com calma."],
 ["O retorno está incluso?","Sim. O retorno para avaliação dos exames solicitados está incluso quando acontece em até 30 dias. Os detalhes são passados no agendamento pelo WhatsApp."]
];
var fl=document.getElementById("faqList");
fl.innerHTML=FAQ.map(function(q,i){return '<div class="qa'+(i===0?' open':'')+'"><button type="button" aria-expanded="'+(i===0)+'"><span>'+esc(q[0])+'</span><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1F4E8C" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></button><div class="a"><div><p>'+esc(q[1])+'</p></div></div></div>';}).join("");
fl.querySelectorAll(".qa").forEach(function(qa){qa.querySelector("button").onclick=function(){
 var o=!qa.classList.contains("open");
 fl.querySelectorAll(".qa").forEach(function(x){x.classList.remove("open");x.querySelector("button").setAttribute("aria-expanded","false");});
 if(o){qa.classList.add("open");qa.querySelector("button").setAttribute("aria-expanded","true");}
};});
