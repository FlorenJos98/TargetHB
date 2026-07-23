document.addEventListener('DOMContentLoaded', () => { 
    const card = document.getElementById('birthday-card');
    const typeText = document.getElementById('typewriter-text');
    const celebrateBtn = document.getElementById('celebrate-btn');
    const cardFront = document.querySelector('.card-front');
    
    const bgCanvas = document.getElementById('bg-canvas');
    const bgCtx = bgCanvas.getContext('2d');
    
    const fwCanvas = document.getElementById('fw-canvas');
    const fwCtx = fwCanvas.getContext('2d');

    let isOpened = false;
    const fullMessage = "Hoy celebramos un día muy especial.\n\nDeseo que cada uno de tus sueños se haga realidad.\n\nQue nunca falten la salud, la felicidad, el amor y las personas que más quieres.\n\nGracias por ser una persona increíble.\n\nQue este nuevo año de vida esté lleno de aventuras, sonrisas y momentos inolvidables.\n\n¡Feliz cumpleaños!";

    card.addEventListener('click', () => {
        if (!isOpened) {
            isOpened = true;
            card.classList.add('open');
            
            setTimeout(() => {
                if (cardFront) {
                    cardFront.style.visibility = 'hidden';
                }
            }, 900); 
            
            setTimeout(startTypewriter, 1800);
        }
    });

    function startTypewriter() {
        typeText.innerHTML = ''; 
        let i = 0;
        
        const existingCursor = document.querySelector('.cursor');
        if (existingCursor) {
            existingCursor.remove();
        }

        const cursor = document.createElement('span');
        cursor.className = 'cursor';
        typeText.parentNode.appendChild(cursor);

        function typeWriter() {
            if (i < fullMessage.length) {
                let char = fullMessage.charAt(i);
                if (char === '\n') {
                    typeText.innerHTML += '<br>';
                } else {
                    typeText.innerHTML += char;
                }
                i++;
                setTimeout(typeWriter, 40); 
            } else {
                setTimeout(() => {
                    cursor.style.display = 'none';
                    if (celebrateBtn) {
                        celebrateBtn.classList.remove('d-none');
                        celebrateBtn.classList.add('celebrate-btn');
                    }
                }, 500);
            }
        }
        typeWriter();
    }
    function resizeCanvas() {
        if (bgCanvas && fwCanvas) {
            bgCanvas.width = window.innerWidth;
            bgCanvas.height = window.innerHeight;
            fwCanvas.width = window.innerWidth;
            fwCanvas.height = window.innerHeight;
        }
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas(); 

    let stars = [];
    for (let i = 0; i < 80; i++) {
        stars.push({
            x: Math.random() * (window.innerWidth || 360),
            y: Math.random() * (window.innerHeight || 640),
            r: Math.random() * 1.5 + 0.5,
            vx: (Math.random() - 0.5) * 0.3,
            vy: (Math.random() - 0.5) * 0.3,
            alpha: Math.random()
        });
    }

    function animateBackground() {
        if (!bgCtx) return;
        bgCtx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
        
        stars.forEach(star => {
            star.x += star.vx;
            star.y += star.vy;
            
            if (star.x < 0 || star.x > bgCanvas.width) star.vx *= -1;
            if (star.y < 0 || star.y > bgCanvas.height) star.vy *= -1;
            
            star.alpha += (Math.random() - 0.5) * 0.05;
            if (star.alpha < 0.2) star.alpha = 0.2;
            if (star.alpha > 0.8) star.alpha = 0.8;

            bgCtx.beginPath();
            bgCtx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
            bgCtx.fillStyle = `rgba(255, 255, 255, ${star.alpha})`;
            bgCtx.fill();
        });
        
        requestAnimationFrame(animateBackground);
    }
    animateBackground();

    let celebrationParticles = [];
    const colors = ['#ff0a54', '#ff477e', '#ff7096', '#ff85a1', '#fbb1bd', '#ffd700', '#00d2ff', '#00ff00', '#ffffff'];

    if (celebrateBtn) {
        celebrateBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation(); 
            launchCelebration();
        });
    }

    function launchCelebration() {
        for (let i = 0; i < 12; i++) {
            setTimeout(() => {
                const targetX = Math.random() * fwCanvas.width;
                const targetY = Math.random() * (fwCanvas.height * 0.6);
                createExplosion(targetX, targetY);
            }, i * 250);
        }

        for (let i = 0; i < 220; i++) {
            celebrationParticles.push({
                x: Math.random() * fwCanvas.width,
                y: fwCanvas.height + 20,
                vx: (Math.random() - 0.5) * 12,
                vy: (Math.random() - 1) * 18 - 8,
                size: Math.random() * 8 + 4,
                color: colors[Math.floor(Math.random() * colors.length)],
                life: 1,
                decay: Math.random() * 0.008 + 0.004,
                type: Math.random() > 0.8 ? 'balloon' : 'confetti',
                angle: Math.random() * 360,
                spin: (Math.random() - 0.5) * 10
            });
        }
    }

    function createExplosion(x, y) {
        const particleCount = 90;
        for (let i = 0; i < particleCount; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = Math.random() * 7 + 2;
            celebrationParticles.push({
                x: x,
                y: y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                size: Math.random() * 3 + 1.5,
                color: colors[Math.floor(Math.random() * colors.length)],
                life: 1,
                decay: Math.random() * 0.02 + 0.01,
                type: 'firework'
            });
        }
    }

    function animateCelebration() {
        if (!fwCtx) return;
        fwCtx.clearRect(0, 0, fwCanvas.width, fwCanvas.height);
        
        for (let i = celebrationParticles.length - 1; i >= 0; i--) {
            let p = celebrationParticles[i];
            
            p.x += p.vx;
            p.y += p.vy;
            
            if (p.type === 'balloon') {
                p.vy -= 0.05; 
                p.x += Math.sin(p.y * 0.03) * 1.5; 
            } else if (p.type === 'confetti') {
                p.vy += 0.12; 
            } else {
                p.vy += 0.18; 
            }
            
            p.life -= p.decay;
            p.angle += p.spin;
            
            if (p.life <= 0 || p.y < -60 || p.y > fwCanvas.height + 100) {
                celebrationParticles.splice(i, 1);
                continue;
            }

            fwCtx.save();
            fwCtx.translate(p.x, p.y);
            fwCtx.rotate(p.angle * Math.PI / 180);
            fwCtx.globalAlpha = Math.max(0, p.life);
            fwCtx.fillStyle = p.color;

            if (p.type === 'confetti') {
                fwCtx.fillRect(-p.size/2, -p.size/2, p.size, p.size);
            } else if (p.type === 'balloon') {
                // Dibujar globo
                fwCtx.beginPath();
                fwCtx.ellipse(0, 0, p.size, p.size * 1.3, 0, 0, Math.PI * 2);
                fwCtx.fill();
                // Hilo del globo
                fwCtx.beginPath();
                fwCtx.moveTo(0, p.size * 1.3);
                fwCtx.lineTo(0, p.size * 2.5);
                fwCtx.strokeStyle = 'rgba(255,255,255,0.6)';
                fwCtx.lineWidth = 1;
                fwCtx.stroke();
            } else {
                fwCtx.beginPath();
                fwCtx.arc(0, 0, p.size, 0, Math.PI * 2);
                fwCtx.fill();
            }
            fwCtx.restore();
        }
        
        requestAnimationFrame(animateCelebration);
    }
    animateCelebration();
});