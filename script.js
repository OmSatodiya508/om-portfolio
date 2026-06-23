// =========================
// TYPING ANIMATION
// =========================

var typed = new Typed("#typing", {
  strings: [
    "Robotics Engineer",
    "Automation Enthusiast",
    "Industrial Robotics Learner",
    "FANUC RoboGuide Programmer",
    "Future Robotics Innovator"
  ],
  typeSpeed: 70,
  backSpeed: 40,
  backDelay: 1500,
  loop: true
});

// =========================
// PARTICLES BACKGROUND
// =========================

particlesJS("particles-js", {
  particles: {
    number: {
      value: 80,
      density: {
        enable: true,
        value_area: 800
      }
    },

    color: {
      value: "#00d4ff"
    },

    shape: {
      type: "circle"
    },

    opacity: {
      value: 0.5
    },

    size: {
      value: 3,
      random: true
    },

    line_linked: {
      enable: true,
      distance: 150,
      color: "#00d4ff",
      opacity: 0.3,
      width: 1
    },

    move: {
      enable: true,
      speed: 2,
      direction: "none",
      random: false,
      straight: false,
      out_mode: "out",
      bounce: false
    }
  },

  interactivity: {
    detect_on: "canvas",

    events: {
      onhover: {
        enable: true,
        mode: "repulse"
      },

      onclick: {
        enable: true,
        mode: "push"
      }
    },

    modes: {
      repulse: {
        distance: 100
      },

      push: {
        particles_nb: 4
      }
    }
  },

  retina_detect: true
});

// =========================
// SCROLL REVEAL
// =========================

const observer = new IntersectionObserver(
(entries) => {

entries.forEach((entry) => {

if (entry.isIntersecting) {
entry.target.classList.add("show");
}

});

},
{
threshold: 0.15
}
);

const hiddenElements =
document.querySelectorAll(
".project-card,.skill-card,.timeline-item,.about-card,.contact-card"
);

hiddenElements.forEach((el) => {
el.classList.add("hidden");
observer.observe(el);
});

// =========================
// ACTIVE NAVBAR LINK
// =========================

const sections =
document.querySelectorAll("section");

const navLinks =
document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

let current = "";

sections.forEach((section) => {

const sectionTop =
section.offsetTop - 150;

if (
pageYOffset >= sectionTop
) {
current = section.getAttribute("id");
}

});

navLinks.forEach((link) => {

link.classList.remove("active");

if (
link.getAttribute("href")
=== "#" + current
) {
link.classList.add("active");
}

});

});

// =========================
// NAVBAR BACKGROUND
// =========================

window.addEventListener(
"scroll",
function () {

const navbar =
document.querySelector(".navbar");

if (window.scrollY > 50) {

navbar.style.background =
"rgba(0,0,0,0.85)";

} else {

navbar.style.background =
"rgba(0,0,0,0.3)";
}

}
);

// =========================
// COUNTER ANIMATION
// =========================

function animateCounter(
id,
start,
end,
duration
) {

let obj =
document.getElementById(id);

if (!obj) return;

let range = end - start;

let current = start;

let increment =
end > start ? 1 : -1;

let stepTime =
Math.abs(
Math.floor(
duration / range
)
);

let timer =
setInterval(() => {

current += increment;

obj.innerText = current;

if (current == end) {
clearInterval(timer);
}

}, stepTime);
}

// =========================
// SMOOTH FADE ON LOAD
// =========================

window.onload = () => {

document.body.style.opacity = "0";

setTimeout(() => {

document.body.style.transition =
"1s";

document.body.style.opacity =
"1";

}, 100);

};

// =========================
// BACK TO TOP BUTTON
// =========================

const btn =
document.createElement("button");

btn.innerHTML = "⬆";

btn.id = "topBtn";

document.body.appendChild(btn);

btn.style.position = "fixed";
btn.style.bottom = "25px";
btn.style.right = "25px";
btn.style.width = "50px";
btn.style.height = "50px";
btn.style.border = "none";
btn.style.borderRadius = "50%";
btn.style.background = "#00d4ff";
btn.style.color = "#000";
btn.style.fontSize = "20px";
btn.style.cursor = "pointer";
btn.style.display = "none";
btn.style.zIndex = "999";

window.addEventListener("scroll", () => {

if (window.scrollY > 300) {
btn.style.display = "block";
} else {
btn.style.display = "none";
}

});

btn.addEventListener("click", () => {

window.scrollTo({
top: 0,
behavior: "smooth"
});

});

// =========================
// CONSOLE MESSAGE
// =========================

console.log(
"%c Welcome To Om Satodiya Portfolio",
"color:#00d4ff;font-size:18px;font-weight:bold;"
);

window.addEventListener("DOMContentLoaded", () => {

const cursor = document.querySelector(".cursor-glow");

let mouseX = 0;
let mouseY = 0;
let posX = 0;
let posY = 0;

document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function animate() {
    posX += (mouseX - posX) * 0.08;
    posY += (mouseY - posY) * 0.08;

    cursor.style.left = posX + "px";
    cursor.style.top = posY + "px";

    requestAnimationFrame(animate);
}

animate();

});

let mouseX = 0;
let mouseY = 0;

let posX = 0;
let posY = 0;

document.addEventListener("mousemove",(e)=>{
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function animate(){

    posX += (mouseX - posX) * 0.15;
    posY += (mouseY - posY) * 0.15;

    cursor.style.left = posX + "px";
    cursor.style.top = posY + "px";

    requestAnimationFrame(animate);
}

animate();

alert("JS Loaded Successfully");

ScrollReveal().reveal('.section-title',{
    distance:'60px',
    duration:1200,
    origin:'bottom'
});

ScrollReveal().reveal('.project-card',{
    interval:200,
    distance:'80px',
    origin:'bottom'
});

ScrollReveal().reveal('.skill-card',{
    interval:150,
    distance:'50px',
    origin:'left'
});

VanillaTilt.init(document.querySelectorAll(".project-card,.certificate-card"),{
    max:10,
    speed:400,
    glare:true,
    "max-glare":0.3,
});


animateCursor();