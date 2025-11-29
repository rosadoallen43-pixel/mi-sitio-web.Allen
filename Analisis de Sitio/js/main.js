// JavaScript educativo: interacción mínima y comentada para estudiantes

document.addEventListener('DOMContentLoaded', function(){
  const themeBtn = document.getElementById('themeBtn');
  const body = document.body;
  const navToggle = document.getElementById('navToggle');
  const navList = document.querySelector('.nav-list');
  const showHintBtn = document.getElementById('showHint');

  // Tema: persistir elección en localStorage
 const savedTheme = localStorage.getItem('animelab-theme'); 
if (savedTheme === 'light') {
  document.body.classList.add('light');
  themeBtn.textContent = '☀️';
} else {
  themeBtn.textContent = '🌙'; // si no hay nada guardado, por defecto es dark
}

// 2) Cambiar tema al hacer clic
themeBtn.addEventListener('click', () => {
  document.body.classList.toggle('light');

  const isLight = document.body.classList.contains('light');

  // Guardar selección del usuario
  localStorage.setItem('animelab-theme', isLight ? 'light' : 'dark');

  themeBtn.textContent = isLight ? '☀️' : '🌙';
});

  // Navegación en móvil
 navToggle.addEventListener('click', function () {
  const expanded = navToggle.getAttribute('aria-expanded') === 'true';

  navToggle.setAttribute('aria-expanded', !expanded);

  // Animación del botón hamburguesa → X
  navToggle.classList.toggle('active');

  // Mostrar / ocultar menú
  navList.classList.toggle('show');
});
document.querySelectorAll('.nav-list a').forEach(link => {
  link.addEventListener('click', () => {
    navList.classList.remove('show');
    navToggle.classList.remove('active');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});
  // Lightbox funciones
  window.openLightbox = function(src){
    const lightbox = document.getElementById('lightbox');
    const img = document.getElementById('lightboxImg');
    img.src = src;
    lightbox.style.display = 'flex';
  };
  window.closeLightbox = function(e){
    if (e.target.id === 'lightbox' || e.target.id === 'lightboxImg') {
      document.getElementById('lightbox').style.display = 'none';
      document.getElementById('lightboxImg').src = '';
    } else if (e.target.id === 'lightbox') {
      document.getElementById('lightbox').style.display = 'none';
    }
  };



  window.showProfile = function (name) {
    const profiles = {
      "Sakura": {
        img: "assets/imagen.jpg",
        desc: "Estudiante ninja con habilidades de poda elemental.",
        extra: "Serie: Naruto • Habilidades: control del chakra, podas de precisión."
      },
      "Ryu": {
        img: "assets/sustituto.jpg",
        desc: "Piloto de mecha experto en tácticas defensivas.",
        extra: "Serie: Street Fighter • Habilidades: artes marciales avanzadas."
      },
      "Luna": {
        img: "assets/Luna_.webp",
        desc: "Astrónoma y hechicera: domina la gravedad.",
        extra: "Original • Habilidades: magia gravitacional, lectura estelar."
      },
      "zoro": {
        img: "assets/Zoro_.webp",
        desc: "Espadachín, mano derecha del futuro Rey de los Piratas.",
        extra: "Serie: One Piece • Habilidades: Santoryu, Haki."
      }
    };

    const data = profiles[name];
    if (!data) return;

    document.getElementById("profileImg").src = data.img;
    document.getElementById("profileName").textContent = name;
    document.getElementById("profileDesc").textContent = data.desc;
    document.getElementById("profileExtra").textContent = data.extra;

    const modal = document.getElementById("profileModal");

    // Mostrar
    modal.style.display = "flex";

    // Animación (necesita un micro-delay para que el CSS detecte el cambio)
    setTimeout(() => {
      modal.classList.add("active");
    }, 10);
  };

  window.closeProfile = function () {
    const modal = document.getElementById("profileModal");

    // Quitar animación
    modal.classList.remove("active");

    // Esperar la animación antes de ocultarlo
    setTimeout(() => {
      modal.style.display = "none";
    }, 200); // duración en ms (debe coincidir con la del CSS)
  };





 const form = document.getElementById("contactForm");
const msg = document.getElementById("formMsg");

form.addEventListener("submit", function (e) {
    e.preventDefault(); // detenemos envío

    let nombre = document.getElementById("name");
    let correo = document.getElementById("email");
    let mensaje = document.getElementById("message");

    msg.classList.remove("error", "success");

    // Si falta un campo → mensaje rojo + activar aviso del navegador
    if (nombre.value.trim() === "" || correo.value.trim() === "" || mensaje.value.trim() === "") {
        
        msg.textContent = "Debes llenar todos los campos para enviar.";
        msg.classList.add("error");

        // fuerza al navegador a mostrar el globito amarillo del primer campo vacío
        if (nombre.value.trim() === "") nombre.reportValidity();
        else if (correo.value.trim() === "") correo.reportValidity();
        else if (mensaje.value.trim() === "") mensaje.reportValidity();

        return;
    }

    // Si todo está bien → mensaje verde
    msg.textContent = "¡Mensaje enviado con éxito!";
    msg.classList.add("success");

    form.reset();
});



  // Botón pista que demuestra manipulación del DOM
  showHintBtn.addEventListener('click', function(){
    const hint = document.createElement('div');
    hint.className = 'hint';
    hint.textContent = 'Pista: Revisa css/style.css para encontrar variables y layout. Revisa js/main.js para ver eventos.';
    document.querySelector('.hero').appendChild(hint);
    setTimeout(()=> hint.remove(), 6000);
  });
  // Carrusel de noticias
const track = document.getElementById("newsTrack");
const prev = document.getElementById("newsPrev");
const next = document.getElementById("newsNext");

prev.addEventListener("click", () => {
  track.scrollBy({ left: -300, behavior: "smooth" });
});

next.addEventListener("click", () => {
  track.scrollBy({ left: 300, behavior: "smooth" });
});


window.openNews = function(id) {

  const newsData = {
    1: {
      title: "Nuevo episodio",
      date: "20 Feb 2025",
      img: "assets/noticia1.jpg",
      text: "este somingo nuevo episodio de la franquisia."
    },
    2: {
      title: "Arco final",
      date: "3 Mar 2025",
      img: "assets/noticia 2.webp",
      text: "El arco mas genial de boku no hero esta por comezar."
    },
    3: {
      title: "Nuevo Isekai",
      date: "11 Mar 2025",
      img: "assets/noticia 3.webp",
      text: "Una comedia isekai muy esperada por la comunidad otaku."
    }
  };

  const news = newsData[id];
  if (!news) return;

  document.getElementById("newsTitle").textContent = news.title;
  document.getElementById("newsDate").textContent = news.date;
  document.getElementById("newsImg").src = news.img;
  document.getElementById("newsDesc").textContent = news.text;

  document.getElementById("newsModal").style.display = "flex";
  setTimeout(() => modal.classList.add("active"), 10); };

  window.closeNewsModal = function() { const modal = document.getElementById("newsModal"); modal.classList.remove("active"); setTimeout(() => modal.style.display = "none", 200); }; });
// no aqui

const spanAnio = document.querySelector("#anio");
  if (spanAnio) {
    spanAnio.textContent = new Date().getFullYear();
  }
const audio = document.getElementById("audioAnime");
const btnMusica = document.getElementById("btnMusica");
const playBtn = document.getElementById("playBtn");
const pauseBtn = document.getElementById("pauseBtn");
const muteBtn = document.getElementById("muteBtn");
const volumen = document.getElementById("volumen");

btnMusica.addEventListener("click", () => {
    if (audio.paused) {
        audio.play();
        btnMusica.textContent = "🔊";
    } else {
        audio.pause();
        btnMusica.textContent = "🔈";
    }
});

playBtn.addEventListener("click", () => audio.play());
pauseBtn.addEventListener("click", () => audio.pause());

muteBtn.addEventListener("click", () => {
    audio.muted = !audio.muted;
    muteBtn.textContent = audio.muted ? "🔇" : "🔊";
});

volumen.addEventListener("input", () => {
    audio.volume = volumen.value;
});

document.addEventListener("DOMContentLoaded", () => {
  const wrapper = document.createElement("div");
  wrapper.className = "page-wrapper";

  Array.from(document.body.children).forEach(child => {
    if (!child.id.includes("Modal") && child.id !== "lightbox") {
      wrapper.appendChild(child);
    }
  });

  document.body.insertBefore(wrapper, document.body.firstChild);
  document.addEventListener('DOMContentLoaded', () => {
  const clickSound = document.getElementById('clickSound');

  // Selecciona todos los botones (o cualquier elemento clickeable)
  
  });
const creditsBtn = document.getElementById('creditsBtn');

// Crear modal dinámicamente al hacer clic
creditsBtn.addEventListener('click', () => {
  // Revisar si ya existe
  let modal = document.getElementById('creditsModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'creditsModal';
    modal.className = 'profile-modal';
    modal.innerHTML = `
      <div class="profile-content">
        <button class="close-btn" id="closeCreditsBtn">✖</button>
        <h2>Créditos de AnimeLab</h2>
        <p><strong>Desarrolladores:</strong> ALLEN ROSADO CHAN</p>
        <p><strong>Grupo:</strong>4 cuatrimestre</p>
        <p><strong>Asignatura:</strong> Desarrollo Web</p>
        <p><strong>Proyecto:</strong> AnimeLab es un sitio educativo para practicar HTML, CSS y JavaScript, mostrando personajes, galería, noticias y formularios interactivos.</p>
        <p>Redes / Portafolio:</p>
        <ul>
          <li><a href="https://www.facebook.com/share/1BhoCeW3iD/" target="_blank">mi facebook</a></li>
          <li><a href="https://www.facebook.com/share/1CpJaEvmby/" target="_blank">la escuela</a></li>
        </ul>
      </div>
    `;
    document.body.appendChild(modal);

    // Cerrar modal
    document.getElementById('closeCreditsBtn').addEventListener('click', () => {
      modal.classList.remove('active');
      setTimeout(() => modal.style.display = 'none', 300);
    });
  }

  modal.style.display = 'flex';
  setTimeout(() => modal.classList.add('active'), 10);
});



});




