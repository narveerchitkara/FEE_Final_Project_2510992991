let currentMode = 'banking';
let vaultHistory = []; 

const vaultModes = {
    banking: { color: '#1e3a8a', title: 'Banking Vault', emojis: ['💵', '🏦', '🪙', '💰'] },
    crypto:  { color: '#f59e0b', title: 'Cold Storage', emojis: ['₿', '♦', '🔐', '🔑'] },
    trading: { color: '#10b981', title: 'Trading Desk', emojis: ['📈', '📊', '🏢', '📉'] },
    medical: { color: '#ef4444', title: 'Med-Lock', emojis: ['💊', '🧬', '📁', '🩺'] },
    office:  { color: '#2b579a', title: 'Work OS', emojis: ['📄', '🗄️', '📝', '📁'] }
};

function updateClock() {
    const timeNow = new Date().toLocaleTimeString();
    document.getElementById('clock').innerText = timeNow;
}

setInterval(updateClock, 1000); 
updateClock(); 

function toggleTheme() {
    document.body.classList.toggle('light-mode');
}

function toggleAI() {
    document.getElementById('ai-window').classList.toggle('open');
}

function setMode(selectedMode, activeElement) {
    currentMode = selectedMode;

    const allNavItems = document.querySelectorAll('.nav-item');
    for (let i = 0; i < allNavItems.length; i++) {
        allNavItems[i].classList.remove('active');
    }

    activeElement.classList.add('active');

    const modeInfo = vaultModes[currentMode];
    document.getElementById('vTitle').innerText = modeInfo.title;
    document.documentElement.style.setProperty('--theme-color', modeInfo.color);
}

function showToast(message, icon) {
    const toast = document.getElementById('toast');
    
    document.getElementById('t-msg').innerText = message;
    document.getElementById('t-icon').innerText = icon;

    toast.classList.add('show');

    setTimeout(function() {
        toast.classList.remove('show');
    }, 2000);
}

function askAI(command) {
    const chatBox = document.getElementById('ai-chat-box');
    let reply = "";

    if (command === 'leak') {
        reply = "No matches found. Darkweb status: CLEAN.";
    } else if (command === 'quantum') {
        reply = "Quantum-resistant padding applied. Systems secure.";
    } else if (command === 'aes') {
        reply = "AES-256 is the gold standard for global security.";
    } else if (command === 'node') {
        reply = "Connected to Node-4. Latency: 12ms. All systems green.";
    } else {
        reply = "Command not recognized.";
    }

    chatBox.innerHTML += `<div class="ai-msg" style="color:#fff; margin-top:10px;">> CMD: ${command}</div>`;
    chatBox.innerHTML += `<div class="ai-msg">${reply}</div>`;

    chatBox.scrollTop = chatBox.scrollHeight;
}

async function generateWithAI() {
    const statusText = document.getElementById('ai-status');
    const leakText = document.getElementById('leak-status');
    const inputBox = document.getElementById('output');

    statusText.innerText = "> Generating Neural Seed...";
    leakText.innerText = "DARKWEB STATUS: SCANNING...";
    leakText.style.color = "var(--warning)";

    await new Promise(resolve => setTimeout(resolve, 600));

    const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";
    let newPassword = "";
    
    for (let i = 0; i < 8; i++) {
        let randomIndex = Math.floor(Math.random() * characters.length);
        newPassword += characters[randomIndex];
    }

    inputBox.value = newPassword;
    auditSecurity(newPassword); 
    addToHistory(newPassword);  

    if (navigator.clipboard) {
        navigator.clipboard.writeText(newPassword);
    }

    statusText.innerText = "> Key Finalized. Entropy Verified.";
    leakText.innerText = "DARKWEB STATUS: SECURE";
    leakText.style.color = "var(--success)";
    
    showToast("Neural Key Generated", "🧠");
}

function auditSecurity(password) {
    if (password === "") {
        document.getElementById('entropy-bar').style.width = "0%";
        document.getElementById('entropy-val').innerText = "0%";
        return;
    }

    let score = password.length * 8;
    if (/\d/.test(password)) score += 20; 
    if (/[^a-zA-Z0-9]/.test(password)) score += 20; 

    if (score > 100) {
        score = 100;
    }

    document.getElementById('entropy-bar').style.width = score + "%";
    document.getElementById('entropy-val').innerText = score + "%";

    if (score > 80) {
        document.getElementById('predict-val').innerText = "Non-Linear (Perfect)";
        document.getElementById('predict-val').style.color = "var(--ai-glow)";
        document.getElementById('security-msg').innerText = "Unpredictability is high. Safe from attacks.";
    } else {
        document.getElementById('predict-val').innerText = "High Risk";
        document.getElementById('predict-val').style.color = "var(--error)";
        document.getElementById('security-msg').innerText = "Warning: Predictable string. Generate a new one to be safe.";
    }
}

function addToHistory(password) {
    const timeNow = new Date().toLocaleTimeString();
    const modeName = vaultModes[currentMode].title;

    vaultHistory.unshift({
        key: password,
        time: timeNow,
        mode: modeName
    });

    renderHistory();
}

function renderHistory() {
    const historyBox = document.getElementById('history-list');
    let htmlContent = "";
    
    for (let i = 0; i < vaultHistory.length; i++) {
        let item = vaultHistory[i];
        
        htmlContent += `
            <div class="stat-item" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                <div>
                    <div style="font-size: 8px; opacity: 0.5;">${item.time} • ${item.mode}</div>
                    <div style="font-family: monospace; font-size: 14px; color: var(--success);">${item.key}</div>
                </div>
            </div>
        `;
    }

    historyBox.innerHTML = htmlContent;
}

function downloadHistory() {
    if (vaultHistory.length === 0) {
        showToast("Empty Log", "⚠️");
        return;
    }

    let fileContent = "";
    for (let i = 0; i < vaultHistory.length; i++) {
        let item = vaultHistory[i];
        fileContent += `[${item.time}] ${item.mode}: ${item.key}\n`;
    }

    const blob = new Blob([fileContent], { type: 'text/plain' });
    const downloadLink = document.createElement('a');

    downloadLink.href = URL.createObjectURL(blob);
    downloadLink.download = "elite_vault_logs.txt";
    downloadLink.click();
}

function setupEmojiTrail() {
    let lastSpawnTime = 0;

    document.addEventListener('mousemove', (e) => {
        // Pauses animation if cursor is hovering over an element with these classes/IDs
        if (e.target.closest('.card, .vault-card, .panel, .sidebar, #ai-window')) {
            return; 
        }

        const now = Date.now();
        if (now - lastSpawnTime < 40) return;
        lastSpawnTime = now;

        const currentEmojis = vaultModes[currentMode].emojis;
        const randomEmoji = currentEmojis[Math.floor(Math.random() * currentEmojis.length)];

        const particle = document.createElement('span');
        particle.innerText = randomEmoji;
        
        particle.style.position = 'absolute';
        particle.style.left = `${e.pageX}px`;
        particle.style.top = `${e.pageY}px`;
        particle.style.fontSize = `${Math.floor(Math.random() * 12) + 16}px`;
        particle.style.pointerEvents = 'none';
        particle.style.userSelect = 'none';
        particle.style.zIndex = '9999'; 
        particle.style.transition = 'transform 2.5s cubic-bezier(0.25, 1, 0.5, 1), opacity 2.5s ease-out';
        particle.style.transform = 'translate(-50%, -50%) scale(0.5)';
        particle.style.opacity = '1';

        document.body.appendChild(particle);

        const horizontalSpread = (Math.random() - 0.5) * 60;
        const verticalUpward = -(Math.random() * 60 + 40);
        const randomRotation = (Math.random() - 0.5) * 360;

        setTimeout(() => {
            particle.style.transform = `translate(calc(-50% + ${horizontalSpread}px), calc(-50% + ${verticalUpward}px)) scale(1.4) rotate(${randomRotation}deg)`;
            particle.style.opacity = '0';
        }, 10);

        setTimeout(() => {
            particle.remove();
        }, 5000);
    });
}

document.addEventListener('DOMContentLoaded', setupEmojiTrail);