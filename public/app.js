document.addEventListener('DOMContentLoaded', () => {
    const starsContainer = document.getElementById('starsContainer');
    const shootingStarsContainer = document.getElementById('shootingStars');
    const shipsLayer = document.getElementById('shipsLayer');
    const fwCanvas = document.getElementById('fireworksCanvas');
    const ctx = fwCanvas.getContext('2d');

    // Modals & Form Controls
    const writeModal = document.getElementById('writeModal');
    const readModal = document.getElementById('readModal');
    const openWriteModalBtn = document.getElementById('openWriteModalBtn');
    const closeWriteModalBtn = document.getElementById('closeWriteModalBtn');
    const closeReadModalBtn = document.getElementById('closeReadModalBtn');

    const wishForm = document.getElementById('wishForm');
    const senderInput = document.getElementById('senderName');
    const messageInput = document.getElementById('wishMessage');
    const charCount = document.getElementById('charCount');
    const colorSwatches = document.querySelectorAll('.color-swatch');
    const formError = document.getElementById('formError');
    const submitWishBtn = document.getElementById('submitWishBtn');

    const readWishText = document.getElementById('readWishText');
    const readSenderName = document.getElementById('readSenderName');
    const readTimestamp = document.getElementById('readTimestamp');

    let selectedColor = '#fff8e7';
    let uniqueShipId = 0;

    // 1. Starry Night Sky
    function createStars(count = 120) {
        for (let i = 0; i < count; i++) {
            const star = document.createElement('div');
            star.className = 'star';
            const size = Math.random() * 2.3 + 0.8;
            star.style.width = `${size}px`;
            star.style.height = `${size}px`;
            star.style.top = `${Math.random() * 92}%`;
            star.style.left = `${Math.random() * 100}%`;
            star.style.setProperty('--duration', `${Math.random() * 4 + 2}s`);
            starsContainer.appendChild(star);
        }
    }

    // 2. Periodic Shooting Stars Across the Moving Sky
    function spawnShootingStar() {
        const star = document.createElement('div');
        star.className = 'shooting-star';
        star.style.top = `${5 + Math.random() * 35}%`;
        star.style.left = `${35 + Math.random() * 60}%`;
        shootingStarsContainer.appendChild(star);

        setTimeout(() => {
            star.remove();
        }, 1400);
    }

    setInterval(() => {
        if (Math.random() > 0.35) spawnShootingStar();
    }, 2600);

    // 3. Festival Fireworks Animation
    let particles = [];

    function resizeCanvas() {
        fwCanvas.width = fwCanvas.offsetWidth;
        fwCanvas.height = fwCanvas.offsetHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('orientationchange', resizeCanvas);
    resizeCanvas();

    function spawnFirework(x, y) {
        const colors = ['#fef08a', '#fdba74', '#fbcfe8', '#fde047', '#ffffff'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        const sparkCount = 52;

        for (let i = 0; i < sparkCount; i++) {
            const angle = (Math.PI * 2 * i) / sparkCount;
            const speed = Math.random() * 2.8 + 1.2;
            particles.push({
                x,
                y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                alpha: 1,
                decay: Math.random() * 0.015 + 0.01,
                color
            });
        }
    }

    function animateFireworks() {
        ctx.clearRect(0, 0, fwCanvas.width, fwCanvas.height);
        for (let i = particles.length - 1; i >= 0; i--) {
            const p = particles[i];
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.025;
            p.alpha -= p.decay;

            if (p.alpha <= 0) {
                particles.splice(i, 1);
                continue;
            }

            ctx.save();
            ctx.globalAlpha = p.alpha;
            ctx.strokeStyle = p.color;
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p.x - p.vx * 3.8, p.y - p.vy * 3.8);
            ctx.stroke();
            ctx.restore();
        }
        requestAnimationFrame(animateFireworks);
    }

    setInterval(() => {
        const x = fwCanvas.width * (0.14 + Math.random() * 0.22);
        const y = fwCanvas.height * (0.18 + Math.random() * 0.35);
        spawnFirework(x, y);
    }, 20000);

    animateFireworks();

    // 4. Create Glowing Candlelit Paper Ship
    function createShipElement(wish, index, isBrandNew = false) {
        uniqueShipId += 1;
        const gradId = `glow-${uniqueShipId}`;

        const shipBtn = document.createElement('div');
        shipBtn.className = 'paper-ship';
        shipBtn.setAttribute('role', 'button');
        shipBtn.setAttribute('tabindex', '0');
        shipBtn.setAttribute('aria-label', `Read wish from ${wish.senderName || 'Anonymous'}`);

        const depthRatio = (index % 10) / 10;
        const topPercent = 7 + depthRatio * 66;
        const scale = 0.58 + depthRatio * 0.52;
        const duration = 60 - depthRatio * 24;
        const delay = isBrandNew ? 0 : -(Math.random() * duration);

        shipBtn.style.top = `${topPercent}%`;
        shipBtn.style.zIndex = Math.floor(depthRatio * 20) + 1;
        shipBtn.style.setProperty('--sail-duration', `${duration}s`);
        shipBtn.style.setProperty('--sail-delay', `${delay}s`);

        const paperColor = wish.shipColor || '#fff8e7';

        shipBtn.innerHTML = `
      <div style="transform: scale(${scale});">
        <svg class="ship-svg" width="100" height="58" viewBox="0 0 100 58" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="24" r="24" fill="url(#${gradId})" />
          <defs><radialGradient id="${gradId}" cx="0.5" cy="0.5" r="0.5"><stop offset="0%" stop-color="#ffbe0b" stop-opacity="0.9"/><stop offset="55%" stop-color="#fb8500" stop-opacity="0.35"/><stop offset="100%" stop-color="#fb8500" stop-opacity="0"/></radialGradient></defs>
          <rect x="47.5" y="27" width="5" height="9" rx="1" fill="#fffbeb" />
          <path class="candle-flame" d="M50 14C50 14 55 20 55 23.5C55 26 52.8 27.5 50 27.5C47.2 27.5 45 26 45 23.5C45 20 50 14 50 14Z" fill="#ffb703"/>
          <polygon points="50,24 28,42 72,42" fill="${paperColor}" opacity="0.9"/>
          <polygon points="6,36 26,52 74,52 94,36 72,42 28,42" fill="${paperColor}"/>
          <polygon points="50,24 50,52 74,52 94,36 72,42" fill="#f59e0b" opacity="0.2"/>
        </svg>
        <div class="water-reflection"></div>
      </div>
    `;

        shipBtn.addEventListener('click', () => openReadModal(wish));
        shipBtn.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') openReadModal(wish);
        });

        shipsLayer.appendChild(shipBtn);
    }

    // 5. Load Wishes from MongoDB API
    async function loadWishes() {
        try {
            const response = await fetch('/api/wishes');
            if (!response.ok) throw new Error('API unavailable');
            const wishes = await response.json();
            shipsLayer.innerHTML = '';
            wishes.forEach((wish, idx) => createShipElement(wish, idx, false));
        } catch (err) {
            const fallbackWishes = [
                { senderName: 'A Night Stargazer', message: 'May everyone reading this find peace and quiet courage tonight.', shipColor: '#fff8e7', createdAt: new Date().toISOString() },
                { senderName: 'Anonymous', message: 'Wishing good health for my mother and clarity for the year ahead.', shipColor: '#fde68a', createdAt: new Date().toISOString() },
                { senderName: 'Traveler', message: 'To all the dreams still waiting on the horizon—may we reach them.', shipColor: '#fbcfe8', createdAt: new Date().toISOString() }
            ];
            fallbackWishes.forEach((wish, idx) => createShipElement(wish, idx, false));
        }
    }

    // 6. Modal Controls
    function openReadModal(wish) {
        readWishText.textContent = `“${wish.message}”`;
        readSenderName.textContent = `— ${wish.senderName || 'Anonymous'}`;
        const date = wish.createdAt ? new Date(wish.createdAt) : new Date();
        readTimestamp.textContent = date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
        readModal.classList.remove('hidden');
        readModal.setAttribute('aria-hidden', 'false');
    }

    function closeModals() {
        writeModal.classList.add('hidden');
        readModal.classList.add('hidden');
        writeModal.setAttribute('aria-hidden', 'true');
        readModal.setAttribute('aria-hidden', 'true');
        formError.classList.add('hidden');
    }

    openWriteModalBtn.addEventListener('click', () => {
        writeModal.classList.remove('hidden');
        writeModal.setAttribute('aria-hidden', 'false');
        messageInput.focus();
    });

    closeWriteModalBtn.addEventListener('click', closeModals);
    closeReadModalBtn.addEventListener('click', closeModals);

    [writeModal, readModal].forEach((modal) => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModals();
        });
    });

    messageInput.addEventListener('input', () => {
        charCount.textContent = messageInput.value.length;
    });

    colorSwatches.forEach((swatch) => {
        swatch.addEventListener('click', () => {
            colorSwatches.forEach((s) => s.classList.remove('active'));
            swatch.classList.add('active');
            selectedColor = swatch.dataset.color;
        });
    });

    // 7. Launch New Wish & Trigger Celebratory Firework
    wishForm.addEventListener('submit', async(e) => {
        e.preventDefault();
        formError.classList.add('hidden');

        const payload = {
            senderName: senderInput.value.trim() || 'Anonymous',
            message: messageInput.value.trim(),
            shipColor: selectedColor
        };

        if (!payload.message) return;

        submitWishBtn.disabled = true;
        submitWishBtn.textContent = 'Releasing...';

        try {
            const response = await fetch('/api/wishes', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Could not launch paper ship.');
            }

            createShipElement(data, Math.floor(Math.random() * 10), true);
            spawnFirework(fwCanvas.width * 0.25, fwCanvas.height * 0.32);
            spawnShootingStar();

            wishForm.reset();
            charCount.textContent = '0';
            closeModals();
        } catch (err) {
            formError.textContent = err.message;
            formError.classList.remove('hidden');
        } finally {
            submitWishBtn.disabled = false;
            submitWishBtn.textContent = 'Light Candle & Release';
        }
    });

    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModals(); });

    // Rising sky lanterns
    const skyEl = document.querySelector('.sky');

    function spawnLantern() {
        const l = document.createElement('div');
        l.className = 'sky-lantern';
        l.style.left = `${5 + Math.random() * 90}%`;
        l.style.setProperty('--dur', `${14 + Math.random() * 10}s`);
        l.style.setProperty('--drift', `${(Math.random() - 0.5) * 120}px`);
        l.style.scale = `${0.7 + Math.random() * 0.7}`;
        skyEl.appendChild(l);
        setTimeout(() => l.remove(), 25000);
    }
    for (let i = 0; i < 4; i++) setTimeout(spawnLantern, i * 700);
    setInterval(spawnLantern, 2800);

    createStars();
    loadWishes();
});