// =========================================================================
// --- BASE DE DONNÉES CLINIQUE (140 Mots de la Santé sur 7 Niveaux) ---
// =========================================================================
const healthData = [
    // NIVEAU 1 : Le Corps Humain & Les Sens (20 mots)
    { en: "Head", fr: "Tête", emoji: "👤", level: 1 },
    { en: "Heart", fr: "Cœur", emoji: "❤️", level: 1 },
    { en: "Lungs", fr: "Poumons", emoji: "🫁", level: 1 },
    { en: "Stomach", fr: "Estomac", emoji: "🤰", level: 1 },
    { en: "Bone", fr: "Os", emoji: "🦴", level: 1 },
    { en: "Blood", fr: "Sang", emoji: "🩸", level: 1 },
    { en: "Skin", fr: "Peau", emoji: "✋", level: 1 },
    { en: "Muscle", fr: "Muscle", emoji: "💪", level: 1 },
    { en: "Brain", fr: "Cerveau", emoji: "🧠", level: 1 },
    { en: "Eye", fr: "Œil", emoji: "👁️", level: 1 },
    { en: "Ear", fr: "Oreille", emoji: "👂", level: 1 },
    { en: "Mouth", fr: "Bouche", emoji: "👄", level: 1 },
    { en: "Throat", fr: "Gorge", emoji: "🗣️", level: 1 },
    { en: "Tooth", fr: "Dent", emoji: "🦷", level: 1 },
    { en: "Spine", fr: "Colonne vertébrale", emoji: "🦴", level: 1 },
    { en: "Joint", fr: "Articulation", emoji: "🦵", level: 1 },
    { en: "Liver", fr: "Foie", emoji: "🪵", level: 1 },
    { en: "Kidney", fr: "Rein", emoji: "🫘", level: 1 },
    { en: "Vein", fr: "Veine", emoji: "🟦", level: 1 },
    { en: "Finger", fr: "Doigt", emoji: "☝️", level: 1 },

    // NIVEAU 2 : Les Symptômes & Les Petits Bobos (20 mots)
    { en: "Pain", fr: "Douleur", emoji: "⚡", level: 2 },
    { en: "Fever", fr: "Fièvre", emoji: "🌡️", level: 2 },
    { en: "Cough", fr: "Toux", emoji: "😮‍¢", level: 2 },
    { en: "Headache", fr: "Mal de tête", emoji: "💆", level: 2 },
    { en: "Cold", fr: "Rhume", emoji: "🤧", level: 2 },
    { en: "Flu", fr: "Grippe", emoji: "🤢", level: 2 },
    { en: "Injury", fr: "Blessure", emoji: "🩹", level: 2 },
    { en: "Wound", fr: "Plaie", emoji: "🩸", level: 2 },
    { en: "Burn", fr: "Brûlure", emoji: "🔥", level: 2 },
    { en: "Dizziness", fr: "Vertige", emoji: "🌀", level: 2 },
    { en: "Nausea", fr: "Nausée", emoji: "🤢", level: 2 },
    { en: "Sore throat", fr: "Mal de gorge", emoji: "🗣️", level: 2 },
    { en: "Sneeze", fr: "Éternuer", emoji: "🤧", level: 2 },
    { en: "Swelling", fr: "Gonflement", emoji: "🎈", level: 2 },
    { en: "Cramp", fr: "Crampe", emoji: "⚡", level: 2 },
    { en: "Fracture", fr: "Fracture", emoji: "🦴", level: 2 },
    { en: "Sprain", fr: "Entorse", emoji: "🦵", level: 2 },
    { en: "Bruise", fr: "Bleu / Ecchymose", emoji: "🟣", level: 2 },
    { en: "Bleeding", fr: "Saignement", emoji: "🩸", level: 2 },
    { en: "Fatigue", fr: "Fatigue", emoji: "🥱", level: 2 },

    // NIVEAU 3 : À la Pharmacie & Les Traitements (20 mots)
    { en: "Medication", fr: "Médicament", emoji: "💊", level: 3 },
    { en: "Pill", fr: "Pilule / Comprimé", emoji: "💊", level: 3 },
    { en: "Prescription", fr: "Ordonnance", emoji: "📄", level: 3 },
    { en: "Painkiller", fr: "Antidouleur", emoji: "💊", level: 3 },
    { en: "Antibiotic", fr: "Antibiotique", emoji: "🦠", level: 3 },
    { en: "Syrup", fr: "Sirop", emoji: "🧪", level: 3 },
    { en: "Ointment", fr: "Pommade / Crème", emoji: "🧴", level: 3 },
    { en: "Bandage", fr: "Pansement / Bandage", emoji: "🩹", level: 3 },
    { en: "Injection", fr: "Injection / Piqûre", emoji: "💉", level: 3 },
    { en: "Vaccine", fr: "Vaccin", emoji: "💉", level: 3 },
    { en: "Thermometer", fr: "Thermomètre", emoji: "🌡️", level: 3 },
    { en: "Dosage", fr: "Posologie", emoji: "📊", level: 3 },
    { en: "Side effect", fr: "Effet secondaire", emoji: "⚠️", level: 3 },
    { en: "Capsule", fr: "Gélule", emoji: "💊", level: 3 },
    { en: "Drops", fr: "Gouttes", emoji: "💧", level: 3 },
    { en: "First aid kit", fr: "Trousse de secours", emoji: "🧰", level: 3 },
    { en: "Disinfectant", fr: "Désinfectant", emoji: "🧼", level: 3 },
    { en: "Plaster", fr: "Sparadrap", emoji: "🩹", level: 3 },
    { en: "Vitamin", fr: "Vitamine", emoji: "🍊", level: 3 },
    { en: "Treatment", fr: "Traitement", emoji: "🛠️", level: 3 },

    // NIVEAU 4 : À l'Hôpital & Les Spécialistes (20 mots)
    { en: "Hospital", fr: "Hôpital", emoji: "🏥", level: 4 },
    { en: "Doctor", fr: "Médecin / Docteur", emoji: "🩺", level: 4 },
    { en: "Nurse", fr: "Infirmier(e)", emoji: "🧑‍⚕️", level: 4 },
    { en: "Surgeon", fr: "Chirurgien(ne)", emoji: "👨‍⚕️", level: 4 },
    { en: "Patient", fr: "Patient", emoji: "🛌", level: 4 },
    { en: "Emergency", fr: "Urgence", emoji: "🚨", level: 4 },
    { en: "Appointment", fr: "Rendez-vous", emoji: "📅", level: 4 },
    { en: "Surgery", fr: "Chirurgie / Opération", emoji: "🔪", level: 4 },
    { en: "X-ray", fr: "Radiographie", emoji: "🩻", level: 4 },
    { en: "Ambulance", fr: "Ambulance", emoji: "🚑", level: 4 },
    { en: "Ward", fr: "Salle / Service hospitalier", emoji: "🛏️", level: 4 },
    { en: "Wheelchair", fr: "Fauteuil roulant", emoji: "👨‍🦼", level: 4 },
    { en: "Crutches", fr: "Béquilles", emoji: "🩼", level: 4 },
    { en: "Stethoscope", fr: "Stéthoscope", emoji: "🩺", level: 4 },
    { en: "Scan", fr: "Scanner / IRM", emoji: "🖥️", level: 4 },
    { en: "Blood test", fr: "Prise de sang", emoji: "🩸", level: 4 },
    { en: "Clinic", fr: "Clinique", emoji: "🏥", level: 4 },
    { en: "Waiting room", fr: "Salle d'attente", emoji: "🪑", level: 4 },
    { en: "Intensive care", fr: "Réanimation / Soins intensifs", emoji: "🚨", level: 4 },
    { en: "Medical history", fr: "Antécédents médicaux", emoji: "📋", level: 4 },

    // NIVEAU 5 : Maladies & Pathologies (20 mots)
    { en: "Disease", fr: "Maladie", emoji: "🦠", level: 5 },
    { en: "Infection", fr: "Infection", emoji: "🦠", level: 5 },
    { en: "Allergy", fr: "Allergie", emoji: "🤧", level: 5 },
    { en: "Asthma", fr: "Asthme", emoji: "🫁", level: 5 },
    { en: "Diabetes", fr: "Diabète", emoji: "🩸", level: 5 },
    { en: "Cancer", fr: "Cancer", emoji: "🎗️", level: 5 },
    { en: "Stroke", fr: "AVC", emoji: "🧠", level: 5 },
    { en: "Heart attack", fr: "Crise cardiaque", emoji: "❤️", level: 5 },
    { en: "Blood pressure", fr: "Tension artérielle", emoji: "📊", level: 5 },
    { en: "Virus", fr: "Virus", emoji: "🦠", level: 5 },
    { en: "Bacteria", fr: "Bactérie", emoji: "🔬", level: 5 },
    { en: "Inflammation", fr: "Inflammation", emoji: "🔥", level: 5 },
    { en: "Tumor", fr: "Tumeur", emoji: "🌑", level: 5 },
    { en: "Disorder", fr: "Trouble / Dysfonctionnement", emoji: "⚙️", level: 5 },
    { en: "Ulcer", fr: "Ulcère", emoji: "💥", level: 5 },
    { en: "Immune system", fr: "Système immunitaire", emoji: "🛡️", level: 5 },
    { en: "Arthritis", fr: "Arthrite", emoji: "🦴", level: 5 },
    { en: "Obesity", fr: "Obésité", emoji: "⚖️", level: 5 },
    { en: "Pneumonia", fr: "Pneumonie", emoji: "🫁", level: 5 },
    { en: "Symptoms", fr: "Symptômes", emoji: "📋", level: 5 },

    // NIVEAU 6 : Hygiène de Vie & Nutrition (20 mots)
    { en: "Health", fr: "Santé", emoji: "🍏", level: 6 },
    { en: "Wellness", fr: "Bien-être", emoji: "🧘", level: 6 },
    { en: "Diet", fr: "Alimentation / Régime", emoji: "🥗", level: 6 },
    { en: "Exercise", fr: "Exercice physique", emoji: "🏃‍♂️", level: 6 },
    { en: "Nutrition", fr: "Nutrition", emoji: "🥑", level: 6 },
    { en: "Prevention", fr: "Prévention", emoji: "🛡️", level: 6 },
    { en: "Hygiene", fr: "Hygiène", emoji: "🧼", level: 6 },
    { en: "Sleep", fr: "Sommeil", emoji: "💤", level: 6 },
    { en: "Stress", fr: "Stress", emoji: "🤯", level: 6 },
    { en: "Calories", fr: "Calories", emoji: "📊", level: 6 },
    { en: "Hydration", fr: "Hydratation", emoji: "💧", level: 6 },
    { en: "Routine", fr: "Routine / Habitudes", emoji: "📅", level: 6 },
    { en: "Fitness", fr: "Forme physique", emoji: "💪", level: 6 },
    { en: "Addiction", fr: "Addiction / Dépendance", emoji: "🚫", level: 6 },
    { en: "Recovery", fr: "Convalescence / Récupération", emoji: "🛌", level: 6 },
    { en: "Check-up", fr: "Bilan de santé", emoji: "📋", level: 6 },
    { en: "Immunity", fr: "Immunité", emoji: "🛡️", level: 6 },
    { en: "Supplement", fr: "Complément alimentaire", emoji: "💊", level: 6 },
    { en: "Active", fr: "Actif", emoji: "🏃", level: 6 },
    { en: "Mental state", fr: "État mental", emoji: "🧠", level: 6 },

    // NIVEAU 7 : Santé Mentale & Concepts Avancés (20 mots)
    { en: "Anxiety", fr: "Anxiété", emoji: "😟", level: 7 },
    { en: "Depression", fr: "Dépression", emoji: "🌧️", level: 7 },
    { en: "Therapy", fr: "Thérapie", emoji: "🛋️", level: 7 },
    { en: "Diagnosis", fr: "Diagnostic", emoji: "📋", level: 7 },
    { en: "Prognosis", fr: "Pronostic", emoji: "🔮", level: 7 },
    { en: "Psychologist", fr: "Psychologue", emoji: "🧑‍⚕️", level: 7 },
    { en: "Chronic", fr: "Chronique", emoji: "⏳", level: 7 },
    { en: "Acute", fr: "Aigu (maladie)", emoji: "⚡", level: 7 },
    { en: "Remission", fr: "Rémission", emoji: "☀️", level: 7 },
    { en: "Relapse", fr: "Rechute", emoji: "📉", level: 7 },
    { en: "Trauma", fr: "Traumatisme", emoji: "💥", level: 7 },
    { en: "Cognitive", fr: "Cognitif", emoji: "🧠", level: 7 },
    { en: "Genetic", fr: "Génétique", emoji: "🧬", level: 7 },
    { en: "Metabolism", fr: "Métabolisme", emoji: "⚙️", level: 7 },
    { en: "Resuscitation", fr: "Réanimation", emoji: "🫁", level: 7 },
    { en: "Rehabilitation", fr: "Rééducation / Réhabilitation", emoji: "🏋️‍♂️", level: 7 },
    { en: "Burnout", fr: "Épuisement professionnel", emoji: "🕯️", level: 7 },
    { en: "Mindfulness", fr: "Pleine conscience", emoji: "🌱", level: 7 },
    { en: "Syndrome", fr: "Syndrome", emoji: "🧬", level: 7 },
    { en: "Healing", fr: "Guérison", emoji: "✨", level: 7 }
];

// --- ÉTATS GÉNÉRAUX & STATISTIQUES ---
let currentStreak = 0, maxStreak = 0, totalPoints = 0;
let highScores = { quiz: 0, speak: 0, timeattack: 0 };
let favoriteWords = [];
let errorHistory = []; 
let unlockedBadges = []; 
let audioSpeed = 1.0;
let filterOnlyFavs = false;
let searchDirection = 'EN_FR';
let globalAudioCtx = null; 
let selectedVocabularyLevel = 1; 

// --- BADGES DU CLAN MEDICAL ---
const badgesDatabase = [
    { id: "first_perfect", title: "Intervention Parfaite 🎯", desc: "Un sans-faute de 10/10 en Examen Clinique.", icon: "🩺", color: "bg-amber-500 shadow-[0_4px_10px_rgba(245,158,11,0.5)]" },
    { id: "streak_15", title: "Immunité Absolue 🔥", desc: "Série d'enchaînements de 15 diagnostics corrects.", icon: "🔥", color: "bg-gradient-to-r from-red-500 to-brandOrange shadow-[0_4px_10px_rgba(255,0,127,0.5)]" },
    { id: "time_20", title: "Urgentiste d'Élite 🕒", desc: "20 réanimations validées en mode Rush Chrono !", icon: "🚀", color: "bg-cyan-500 shadow-[0_4px_10px_rgba(6,182,212,0.5)]" },
    { id: "polyglotte", title: "Neurochirurgien 🦾", desc: "Tu as percé les mystères du cortex et de la santé mentale.", icon: "🧬", color: "bg-purple-500 shadow-[0_4px_10px_rgba(168,85,247,0.5)]" }
];

function getNextExerciseWord() {
    const currentLevelWords = healthData.filter(f => f.level === parseInt(selectedVocabularyLevel));
    const currentLevelErrors = errorHistory.filter(err => err.level === parseInt(selectedVocabularyLevel));
    if (currentLevelErrors.length > 0 && Math.random() < 0.35) {
        return currentLevelErrors[Math.floor(Math.random() * currentLevelErrors.length)];
    }
    return currentLevelWords[Math.floor(Math.random() * currentLevelWords.length)];
}

function checkAndUnlockBadge(badgeId) {
    if (!unlockedBadges.includes(badgeId)) {
        unlockedBadges.push(badgeId);
        localStorage.setItem('oe_unlocked_badges_health', JSON.stringify(unlockedBadges));
        triggerConfetti();
        if(typeof renderBadgesUI === 'function') renderBadgesUI();
    }
}

// --- MODULE AUDIO ---
let preferredVoice = null;
function initVoices() {
    if (!('speechSynthesis' in window)) return;
    const voices = window.speechSynthesis.getVoices();
    if (voices.length === 0) return;
    let bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en') && (voice.name.includes('Google') || voice.name.includes('Natural') || voice.name.includes('Neural') || voice.name.includes('Premium')));
    if (!bestVoice) bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en') && !voice.name.includes('Desktop'));
    if (!bestVoice) bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en'));
    if (bestVoice) preferredVoice = bestVoice;
}
if ('speechSynthesis' in window) {
    if (window.speechSynthesis.onvoiceschanged !== undefined) window.speechSynthesis.onvoiceschanged = initVoices;
    initVoices();
}

function setAudioSpeed(speed) {
    audioSpeed = speed;
    const btnNormal = document.getElementById('speed-normal');
    const btnSlow = document.getElementById('speed-slow');
    if (btnNormal && btnSlow) {
        if (speed === 1.0) {
            btnNormal.className = "px-3 py-1.5 bg-brandOrange text-white rounded-lg font-black shadow-md";
            btnSlow.className = "px-3 py-1.5 bg-slate-950 text-gray-400 rounded-lg flex items-center gap-1 hover:bg-slate-900 font-bold border border-white/10";
        } else {
            btnNormal.className = "px-3 py-1.5 bg-slate-950 text-gray-400 rounded-lg font-bold hover:bg-slate-900 border border-white/10";
            btnSlow.className = "px-3 py-1.5 bg-brandOrange text-white rounded-lg flex items-center gap-1 font-black shadow-md";
        }
    }
}

function playAudio(text) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-US';
        utterance.rate = audioSpeed;
        if (!preferredVoice) initVoices();
        if (preferredVoice) utterance.voice = preferredVoice;
        window.speechSynthesis.speak(utterance);
    } else {
        const encodedText = encodeURIComponent(text.toLowerCase());
        const audioUrl = `https://translate.google.com/translate_tts?ie=UTF-8&tl=en&client=tw-ob&q=${encodedText}`;
        const audio = new Audio(audioUrl);
        audio.playbackRate = audioSpeed;
        audio.play().catch(e => console.log("Audio failure:", e));
    }
}

function playSoundEffect(type) {
    if (!window.AudioContext && !window.webkitAudioContext) return;
    if (!globalAudioCtx) globalAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (globalAudioCtx.state === 'suspended') globalAudioCtx.resume();
    const osc = globalAudioCtx.createOscillator();
    const gain = globalAudioCtx.createGain();
    osc.connect(gain); gain.connect(globalAudioCtx.destination);
    if (type === 'success') {
        osc.frequency.setValueAtTime(523.25, globalAudioCtx.currentTime);
        osc.frequency.setValueAtTime(659.25, globalAudioCtx.currentTime + 0.1);
        gain.gain.setValueAtTime(0.1, globalAudioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, globalAudioCtx.currentTime + 0.3);
        osc.start(); osc.stop(globalAudioCtx.currentTime + 0.3);
    } else if (type === 'fail') {
        osc.frequency.setValueAtTime(196.00, globalAudioCtx.currentTime);
        osc.frequency.setValueAtTime(146.83, globalAudioCtx.currentTime + 0.15);
        gain.gain.setValueAtTime(0.15, globalAudioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, globalAudioCtx.currentTime + 0.4);
        osc.start(); osc.stop(globalAudioCtx.currentTime + 0.4);
    }
}

function triggerConfetti() {
    for (let i = 0; i < 40; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.backgroundColor = ['#FF007F', '#00FF88', '#8A2BE2', '#FFD166'][Math.floor(Math.random() * 4)];
        confetti.style.transform = `scale(${Math.random() * 0.8 + 0.5})`;
        confetti.style.animationDelay = Math.random() * 1.2 + 's';
        document.body.appendChild(confetti);
        setTimeout(() => confetti.remove(), 4000);
    }
}

// --- HISTORIQUE DES DIAGNOSTICS ---
function registerError(wordObj) {
    if (!errorHistory.some(f => f.en === wordObj.en)) {
        errorHistory.push(wordObj);
        localStorage.setItem('oe_error_history_health', JSON.stringify(errorHistory));
    }
}
function removeError(englishName) {
    errorHistory = errorHistory.filter(f => f.en !== englishName);
    localStorage.setItem('oe_error_history_health', JSON.stringify(errorHistory));
}

function getUserPlayerLevel() {
    return Math.floor(totalPoints / 150) + 1;
}

// --- TITRES CARRIÈRE MÉDICALE ---
function updateLevelAndTitle() {
    const pLevel = getUserPlayerLevel();
    const levelEl = document.getElementById('user-level');
    const titleEl = document.getElementById('user-title');
    if (levelEl) levelEl.innerText = pLevel;

    let title = "Brancardier Stagiaire 🛌";
    if (pLevel >= 3) title = "Secouriste de Rue 🩹";
    if (pLevel >= 6) title = "Infirmier Major Urgentiste 🧪";
    if (pLevel >= 5) checkAndUnlockBadge("polyglotte"); 
    if (pLevel >= 9) title = "Interne en Neurochirurgie 🧠";
    if (pLevel >= 12) title = "Chirurgien Cybernétique 🦾";
    if (pLevel >= 15) title = "Sauveur de l'Humanité G.O.A.T 🌍";

    if (titleEl) titleEl.innerText = title;
    if (typeof updateLevelLockUI === 'function') updateLevelLockUI();
}

function resetStats() {
    if (confirm("Es-tu certain de vouloir écraser toutes les données cliniques et ta progression ?")) {
        const keysToRemove = ['oe_total_points_health', 'oe_high_quiz_health', 'oe_high_speak_health', 'oe_high_timeattack_health', 'oe_max_streak_health', 'oe_fav_health', 'oe_error_history_health', 'oe_unlocked_badges_health'];
        keysToRemove.forEach(key => localStorage.removeItem(key));
        totalPoints = 0; highScores = { quiz: 0, speak: 0, timeattack: 0 }; maxStreak = 0; currentStreak = 0; errorHistory = []; unlockedBadges = []; favoriteWords = [];
        document.getElementById('total-points').innerText = totalPoints;
        document.getElementById('streak-count').innerText = currentStreak;
        document.getElementById('stat-high-quiz').innerText = 0;
        document.getElementById('stat-high-speak').innerText = 0;
        document.getElementById('stat-high-timeattack').innerText = 0;
        document.getElementById('stat-max-streak').innerText = 0;
        updateLevelAndTitle();
        if (typeof renderDict === 'function') renderDict();
        if (typeof updateFlashcard === 'function') updateFlashcard();
        if (typeof renderBadgesUI === 'function') renderBadgesUI();
        if (typeof renderErrorHistory === 'function') renderErrorHistory();
        alert("Mémoire clinique effacée avec succès !");
    }
}

function saveStats() {
    localStorage.setItem('oe_total_points_health', totalPoints);
    localStorage.setItem('oe_high_quiz_health', highScores.quiz);
    localStorage.setItem('oe_high_speak_health', highScores.speak); 
    localStorage.setItem('oe_high_timeattack_health', highScores.timeattack);
    localStorage.setItem('oe_max_streak_health', maxStreak);
}

function loadStats() {
    totalPoints = parseInt(localStorage.getItem('oe_total_points_health')) || 0;
    highScores.quiz = parseInt(localStorage.getItem('oe_high_quiz_health')) || 0;
    highScores.speak = parseInt(localStorage.getItem('oe_high_speak_health')) || 0; 
    highScores.timeattack = parseInt(localStorage.getItem('oe_high_timeattack_health')) || 0;
    maxStreak = parseInt(localStorage.getItem('oe_max_streak_health')) || 0;
    favoriteWords = JSON.parse(localStorage.getItem('oe_fav_health')) || [];
    errorHistory = JSON.parse(localStorage.getItem('oe_error_history_health')) || [];
    unlockedBadges = JSON.parse(localStorage.getItem('oe_unlocked_badges_health')) || [];
    
    document.documentElement.classList.add('dark');
    
    const totalPointsEl = document.getElementById('total-points');
    if (totalPointsEl) totalPointsEl.innerText = totalPoints;
    updateLevelAndTitle();
}