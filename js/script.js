const titolo = document.getElementById("titolo");
const dettagli = document.getElementById("dettagli");
const lettore = document.getElementById("lettore");
const guarda = document.getElementById("guarda");
const sorprendimi = document.getElementById("sorprendimi");

let attuale = null;

function proponi() {
  let possibili = VIDEO.filter(video => video !== attuale);
  if (possibili.length === 0) possibili = VIDEO;

  attuale = possibili[Math.floor(Math.random() * possibili.length)];

  titolo.textContent = attuale.titolo;
  dettagli.textContent = `${attuale.durata} · ${attuale.canale}`;

  lettore.replaceChildren();
  lettore.hidden = true;
  guarda.hidden = false;
}

function mostraVideo() {
  const iframe = document.createElement("iframe");
  iframe.title = attuale.titolo;
  iframe.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
  iframe.allowFullscreen = true;
  iframe.referrerPolicy = "strict-origin-when-cross-origin";
  iframe.src = `https://www.youtube-nocookie.com/embed/${attuale.id}?autoplay=1&playsinline=1&rel=0`;

  lettore.classList.toggle("verticale", attuale.verticale === true);
  lettore.replaceChildren(iframe);
  lettore.hidden = false;
  guarda.hidden = true;
}

guarda.addEventListener("click", mostraVideo);
sorprendimi.addEventListener("click", proponi);

proponi();
