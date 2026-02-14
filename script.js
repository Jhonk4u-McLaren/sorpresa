const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
let particles = [];
let shootingStars = [];
let particleColor = "#ffb7c5"; // Inicial: Pétalos
let isGalaxy = false;

// Ajustar canvas al tamaño de la pantalla
function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

// --- NAVEGACIÓN ---

function showSection2() {
    document.getElementById('sec1').classList.add('hidden');
    document.getElementById('sec2').classList.remove('hidden');
    // Intenta reproducir música
    const audio = document.getElementById('bgMusic');
    audio.play().catch(e => console.log("Esperando clic para audio"));
    
    startTypewriter();
    createParticles(50);
}

function startTypewriter() {
    const text = "Feliz San Valentín 🌷, no te escribo como amigo… te escribo como alguien que quiere intentarlo contigo. Y ojalá este sea el primero de muchos mensajes especiales entre tú y yo. Feliz 14, preciosa 💘";
    let i = 0;
    const target = document.getElementById('typed-text');
    function type() {
        if (i < text.length) {
            target.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, 55);
        } else {
            document.getElementById('btnNext2').classList.remove('hidden');
        }
    }
    type();
}

function showSection3() {
    document.getElementById('sec2').classList.add('hidden');
    document.getElementById('sec3').classList.remove('hidden');
}

function showSection4() {
    document.getElementById('sec3').classList.add('hidden');
    document.getElementById('sec4').classList.remove('hidden');
    document.body.classList.add('galaxy-bg');
    
    isGalaxy = true;
    particleColor = "white";
    particles = []; // Reiniciar para poner estrellas
    createParticles(150); 
}

function sendReply() {
    const val = document.getElementById('replyText').value;
    if(val.trim() !== "") {
        document.getElementById('finalMsg').classList.remove('hidden');
        // Ocultar el formulario para que quede limpio
        document.querySelector('.reply-box textarea').classList.add('hidden');
        document.querySelector('.reply-box button').classList.add('hidden');
        document.querySelector('.reply-box p').classList.add('hidden');
        console.log("Respuesta guardada:", val);
    }
}

// --- EFECTOS VISUALES ---

function createParticles(n) {
    for (let i = 0; i < n; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 2 + 0.5,
            speed: Math.random() * 0.5 + 0.2,
            opacity: Math.random(),
            blink: Math.random() * 0.02
        });
    }
}

function createShootingStar() {
    if (!isGalaxy) return;
    shootingStars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height / 2,
        len: Math.random() * 80 + 20,
        speed: Math.random() * 15 + 5,
        opacity: 1
    });
}

// Intervalo para estrellas fugaces aleatorias
setInterval(() => {
    if(isGalaxy && Math.random() > 0.6) createShootingStar();
}, 1500);

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Dibujar Estrellas o Pétalos
    particles.forEach(p => {
        if (isGalaxy) {
            p.opacity += p.blink;
            if(p.opacity > 1 || p.opacity < 0) p.blink *= -1;
            ctx.fillStyle = `rgba(255, 255, 255, ${Math.abs(p.opacity)})`;
        } else {
            ctx.fillStyle = particleColor;
        }
        
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        
        p.y += p.speed;
        if (p.y > canvas.height) p.y = -10;
    });

    // Dibujar Estrellas Fugaces
    shootingStars.forEach((s, idx) => {
        ctx.strokeStyle = `rgba(255, 255, 255, ${s.opacity})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x + s.len, s.y - s.len);
        ctx.stroke();
        
        s.x -= s.speed;
        s.y += s.speed;
        s.opacity -= 0.03;
        
        if (s.opacity <= 0) shootingStars.splice(idx, 1);
    });

    requestAnimationFrame(animate);
}

animate();