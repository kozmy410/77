// ==========================================
// CONFIGURATION
// ==========================================
// Set your target date here (Format: YYYY-MM-DDTHH:MM:SS)
const TARGET_DATE = "2026-07-06T23:59:59";

// ==========================================
// DOM ELEMENTS
// ==========================================
const mainCountdownElement = document.getElementById('main-countdown');
const secondsCountdownElement = document.getElementById('seconds-countdown');
const themeToggleButton = document.getElementById('theme-toggle');

const infoBtn = document.getElementById('info-btn');
const infoPanel = document.getElementById('info-panel');
const devRes = document.getElementById('dev-res');
const devUa = document.getElementById('dev-ua');

// ==========================================
// THEME TOGGLE LOGIC
// ==========================================
themeToggleButton.addEventListener('click', () => {
    // Desktop check: 1024px wide AND has a real mouse pointer
    const isDesktop = window.innerWidth >= 1024 && window.matchMedia("(hover: hover)").matches;
    
    if (isDesktop) return; // Completely ignore the click on true desktops
    
    document.body.classList.toggle('dark-mode');
});

// ==========================================
// DEVICE INFO LOGIC (The Detective)
// ==========================================
infoBtn.addEventListener('click', () => {
    if (infoPanel.style.display === 'block') {
        infoPanel.style.display = 'none';
    } else {
        const ua = navigator.userAgent.toLowerCase();
        const width = window.innerWidth;
        const height = window.innerHeight;
        const touchPoints = navigator.maxTouchPoints || 0;
        const cores = navigator.hardwareConcurrency || "unknown";
        const lang = navigator.language || "unknown";
        
        let deviceGuess = "ce drq de aparat e ăsta (frigider/mașină de spălat)";
        let deviceIcon = "💻";

        if (ua.includes("iphone")) {
            deviceGuess = "telefon";
            deviceIcon = "📱";
        } else if (ua.includes("ipad") || (ua.includes("macintosh") && touchPoints > 0)) {
            deviceGuess = "tabletă";
            deviceIcon = "📱";
        } else if (ua.includes("macintosh")) {
            deviceGuess = "Mac";
            deviceIcon = "💻";
        } else if (ua.includes("android")) {
            deviceGuess = "Android";
            deviceIcon = "📱";
        } else if (ua.includes("windows")) {
            deviceGuess = "laptop";
            deviceIcon = "💻";
        }

        const spookyMessage = `Știu că esti de pe <strong>${deviceGuess}</strong> ${deviceIcon}.<br>Muhahahahah!`;

        devRes.innerHTML = `
            <div style="font-size: 1.1rem; color: var(--button-text); margin-bottom: 10px;">
                ${spookyMessage}
            </div>
        `;
        
        devUa.style.display = "none";
        infoPanel.style.display = 'block';
    }
});

// ==========================================
// COUNTDOWN LOGIC
// ==========================================
function updateCountdown() {
    const now = new Date().getTime();
    const target = new Date(TARGET_DATE).getTime();
    const difference = target - now;

    if (difference < 0) {
        mainCountdownElement.innerHTML = "NIMIC CĂ TU CAUȚI ÎN COD AHAHAH";
        secondsCountdownElement.innerHTML = "";
        return;
    }

    const totalSeconds = Math.floor(difference / 1000);

    const months = Math.floor(totalSeconds / (30.44 * 24 * 3600));
    const days = Math.floor((totalSeconds % (30.44 * 24 * 3600)) / (24 * 3600));
    const hours = Math.floor((totalSeconds % (24 * 3600)) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    mainCountdownElement.innerHTML = `${months}M ${days}D ${hours}H ${minutes}M ${seconds}S`;
    if(totalSeconds>=20){
    secondsCountdownElement.innerHTML = `Mai ai cam ${totalSeconds} de secunde pana scăpăm de tine!<br> Yaaaaay!🎊🎊🥳🥳🥳🎉🎉`;
    }else{
      secondsCountdownElement.innerHTML = `Mai ai cam ${totalSeconds} secunde pana scăpăm de tine!<br> Yaaaaay!🎊🎊🥳🥳🥳🎉🎉`;  
    }
}

updateCountdown();
setInterval(updateCountdown, 1000);