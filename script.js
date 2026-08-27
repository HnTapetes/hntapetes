const WHATSAPP_NUMBER = "(11) 948957030"; // COLOQUE AQUI O NÚMERO COM DDD, ex.: 
const search = document.getElementById("search");
const cards = [...document.querySelectorAll(".product-card")];

search.addEventListener("input", () => {
  const q = search.value.toLowerCase().trim();
  cards.forEach(card => {
    card.style.display = card.dataset.name.includes(q) || card.dataset.code.includes(q) ? "" : "none";
  });
});

function filtrar(tipo){
  cards.forEach(card => {
    const name = card.dataset.name;
    let ok = tipo === "todos";
    if(tipo === "tapete") ok = name.includes("tapete");
    if(tipo === "nylon") ok = name.includes("nylon");
    if(tipo === "mexicano") ok = name.includes("mexicano");
    if(tipo === "utilidades") ok = /prato|copo|pote|bandeja|cabide|utensílio|funil|porta-filtro|suporte|cofre/.test(name);
    if(tipo === "limpeza") ok = /pá de lixo|desentupidor/.test(name);
    card.style.display = ok ? "" : "none";
  });
}

function pedirWhatsApp(codigo,nome){
  const msg = `Olá! Gostaria de consultar o preço e a disponibilidade do produto #${codigo} - ${nome}.`;
  if(!WHATSAPP_NUMBER){ alert("Primeiro coloque o número do WhatsApp na primeira linha do arquivo script.js."); return; }
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,"_blank");
}
function abrirWhatsAppGeral(){
  const msg = "Olá! Gostaria de conhecer o catálogo da HN Tapetes.";
  if(!WHATSAPP_NUMBER){ alert("Primeiro coloque o número do WhatsApp na primeira linha do arquivo script.js."); return; }
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,"_blank");
}
