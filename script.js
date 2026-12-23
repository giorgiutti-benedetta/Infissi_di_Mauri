// ===== 1. Menu su smartphone =====
const bottoneMenu = document.getElementById("menuToggle");
const menu = document.getElementById("menu");

function impostaMenu(aperto) {
  menu.classList.toggle("aperto", aperto);
  bottoneMenu.setAttribute("aria-expanded", aperto);
}

bottoneMenu.addEventListener("click", function () {
  impostaMenu(!menu.classList.contains("aperto"));
});

// quando tocchi un link il menu si richiude
menu.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    impostaMenu(false);
  });
});


// ===== 2. Linea sotto la barra quando scorri =====
const barra = document.getElementById("barra");

window.addEventListener("scroll", function () {
  barra.classList.toggle("scrolled", window.scrollY > 10);
});


// ===== 3. La finestra che si apre =====
const anta = document.getElementById("anta");
const bottoneFinestra = document.getElementById("apriFinestra");

bottoneFinestra.addEventListener("click", function () {
  const aperta = anta.classList.toggle("aperta");
  bottoneFinestra.textContent = aperta ? "Chiudi la finestra" : "Apri la finestra";
  bottoneFinestra.setAttribute("aria-pressed", aperta);
});


// ===== 4. Modulo: apre WhatsApp con il messaggio già scritto =====
const NUMERO_WHATSAPP = "390000000000";   // <-- metti il numero vero, con prefisso 39 e senza + né spazi

document.getElementById("modulo").addEventListener("submit", function (e) {
  e.preventDefault();   // non ricaricare la pagina

  const nome = document.getElementById("nome").value.trim();
  const comune = document.getElementById("comune").value.trim();
  const richiesta = document.getElementById("messaggio").value.trim();

  let testo = "Buongiorno, sono " + nome + " di " + comune + ". Vorrei un sopralluogo per gli infissi.";
  if (richiesta !== "") {
    testo += " Mi serve: " + richiesta + ".";
  }

  const indirizzo = "https://wa.me/" + NUMERO_WHATSAPP + "?text=" + encodeURIComponent(testo);
  window.open(indirizzo, "_blank", "noopener");
});


// ===== 5. Anno nel piè di pagina =====
document.getElementById("anno").textContent = new Date().getFullYear();
