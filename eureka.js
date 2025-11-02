// Eureka Latin Verse Machine - Digital Simulation
// Based on John Clark's original mechanical automaton (1830-1845)

const drums = {
    drum1: {
        name: "drum1",
        latin: [
            "MARTIA", "TURPIA", "LURIDA", "PESSIMA", "ASPERA",
            "IGNEA", "ALTERA", "BARBARA", "IMPIA", "HORRIDA",
            "SONTIA", "BELLICA", "FERVIDA", "TRUCIDA", "INVIDA"
        ],
        english: [
            "WARLIKE", "DISGRACEFUL", "GHASTLY", "WORST", "HARSH",
            "FIERY", "OTHER", "FOREIGN", "IMPIOUS", "WILD",
            "GUILTY", "WARLIKE", "VIOLENT", "MURDEROUS", "ENVIOUS"
        ]
    },
    drum2: {
        name: "drum2",
        latin: [
            "CASTRA", "SIGNA", "REGNA", "JURA", "FACTA",
            "TEMPLA", "FERRA", "DAMNA", "VERBA", "FRŒNA",
            "VINCLA", "SACRA", "PILA", "SPONSA", "TELA", "VOTA"
        ],
        english: [
            "FORTS", "BANNERS", "KINGDOMS", "OATHS", "DEEDS",
            "TEMPLES", "SWORDS", "INJURY", "WORDS", "CURBS",
            "CHAINS", "RELIGION", "SPEARS", "COVENANTS", "ARMS", "PRAYERS"
        ]
    },
    drum3: {
        name: "drum3",
        latin: [
            "PALAM", "DOMI", "QUIDEM", "FORIS", "MALIS",
            "CITO", "TUIS", "FORIS", "SUIS", "SEQUA",
            "PUTO", "FERIS", "PATET", "FERE", "REIS", "BONIS", "MODIS"
        ],
        english: [
            "OPENLY", "AT HOME", "INDEED", "ABROAD", "EVILS",
            "SPEEDILY", "YOUR", "ABROAD", "OWN", "FOLLOWING",
            "SPLENDID", "WILD", "LIES OPEN", "ABOUT", "DEFENDANTS", "GOOD", "WAYS"
        ]
    },
    drum4: {
        name: "drum4",
        latin: [
            "PRŒNARRANT", "PRODUCUNT", "DECLARANT", "CONQUIRANT", "MONSTRABUNT",
            "PROFUNDUNT", "CORRADUNT", "PROMITTUNT", "CAUSABUNT", "PROMULGANT",
            "DEPROMANT", "PORTENDUNT", "CONFIRMANT", "PRŒMONSTRANT", "CONJUNGUNT",
            "PROGIGNUNT", "DECIDUNT", "PRORITANT"
        ],
        english: [
            "VOW", "LEAD FORWARD", "DECLARE", "PROCURE", "WILL SHOW",
            "POUR OUT", "RAKE UP", "SEND FORTH", "WILL PLEAD", "PUBLISH",
            "FETCH", "FORETELL", "STRENGTHEN", "PREDICT", "JOIN TOGETHER",
            "BEGET", "PERISH", "PRORIPIANT"
        ]
    },
    drum5: {
        name: "drum5",
        latin: [
            "AGMINA", "CRIMINÆ", "LUMINA", "PRŒLIA", "CARMINA",
            "VINCULA", "SPICULA", "NUBILA", "VERBERA", "FŒDERA",
            "JURGIA", "FULGURA", "SOMNIA", "ORGANA", "VULNERA",
            "NOMINA", "MUNERA", "TRISTIA", "TEMPORA"
        ],
        english: [
            "TROOPS", "CHARGES", "LIGHTS", "BATTLES", "SONGS",
            "BONDS", "JAVELINS", "CLOUDS", "BLOWS", "TREATIES",
            "QUARRELS", "LIGHTNING", "DREAMS", "ORGANS", "WOUNDS",
            "NAMES", "DUTIES", "SORROWS", "TIMES"
        ]
    },
    drum6: {
        name: "drum6",
        latin: [
            "MALA", "NIGRA", "RARA", "MULTA", "LETHA",
            "QUÆDAM", "NEQUAM", "DURA", "DENSA", "CREBRA",
            "FUSCA", "PRAVA", "SÆVA", "SENTA", "CARA",
            "FRIMA", "DIRA", "MŒSTA", "TORVA", "MIRA"
        ],
        english: [
            "EVIL", "BLACK", "RARE", "MANY", "DEADLY",
            "A CERTAIN", "HARD", "DENSE", "OFTEN", "DARK",
            "WRONG", "SAVAGE", "ROUGH", "DEAR", "FORMA",
            "DEADLY", "SAD", "GRIM", "WONDERFUL"
        ]
    }
};

let currentVerse = {
    words: [],
    translations: []
};

// Mechanical state
let motiveForce = 100; // Simulates descending weight
let verseCount = 0;
const maxVerses = 50; // Before "winding down"

// Simulate mechanical drum state
// Each drum has momentum, friction, and stopping position influenced by physical factors
let drumStates = [
    { momentum: 0, friction: 0.15, position: 0, targetRotations: 0 },
    { momentum: 0, friction: 0.18, position: 0, targetRotations: 0 },
    { momentum: 0, friction: 0.14, position: 0, targetRotations: 0 },
    { momentum: 0, friction: 0.16, position: 0, targetRotations: 0 },
    { momentum: 0, friction: 0.17, position: 0, targetRotations: 0 },
    { momentum: 0, friction: 0.19, position: 0, targetRotations: 0 }
];

// Simulate mechanical randomness (not pure mathematical random)
// Factors like temperature, friction, initial momentum affect final position
function mechanicalRandom(drumIndex, maxPosition) {
    const state = drumStates[drumIndex];

    // Initial "kick" - simulates the pawl engaging ratchet with variable force
    const kickForce = 0.7 + (Math.random() * 0.6); // Variable engagement force

    // Environmental factors affecting spin
    const temperatureVariation = 1.0 + ((Math.random() - 0.5) * 0.1);
    const frictionVariation = state.friction * (1.0 + ((Math.random() - 0.5) * 0.2));

    // Calculate rotations based on physical simulation
    const baseRotations = kickForce * temperatureVariation / frictionVariation;
    const rotations = baseRotations + ((Math.random() - 0.5) * 0.3); // Mechanical wobble

    // Spring-loaded roller stops drum at discrete positions
    const fullRotations = Math.floor(rotations);
    const partialRotation = rotations - fullRotations;

    // Ratchet mechanism causes discrete stops
    const stoppingPosition = Math.floor(partialRotation * maxPosition);

    // Update state for next run (drums maintain some residual effects)
    state.position = stoppingPosition;
    state.momentum = rotations;

    return stoppingPosition % maxPosition;
}

// Generate a single word from a drum using mechanical selection
function generateWord(drumNumber) {
    const drum = drums[`drum${drumNumber}`];
    const drumIndex = drumNumber - 1;

    // Simulate mechanical drum rotation and stopping
    const index = mechanicalRandom(drumIndex, drum.latin.length);

    return {
        latin: drum.latin[index],
        english: drum.english[index]
    };
}

// Animate drum spin
function animateDrum(drumNumber) {
    const drumElement = document.getElementById(`drum${drumNumber}`);
    drumElement.classList.add('spinning');
    setTimeout(() => {
        drumElement.classList.remove('spinning');
    }, 500);
}

// Update drum display
function updateDrumDisplay(drumNumber, word) {
    const wordElement = document.getElementById(`drum${drumNumber}-word`);
    const translationElement = document.getElementById(`drum${drumNumber}-translation`);

    wordElement.textContent = word.latin;
    translationElement.textContent = word.english;
}

// Update mechanical indicators
function updateMechanicalState() {
    const weightFill = document.getElementById('weight-fill');
    const verseCountEl = document.getElementById('verse-count');
    const statusEl = document.getElementById('mechanism-status');

    weightFill.style.width = `${motiveForce}%`;
    verseCountEl.textContent = `Verses Generated: ${verseCount}`;

    if (motiveForce <= 20) {
        statusEl.textContent = 'Winding Down...';
        statusEl.style.color = '#ff6b6b';
    } else if (motiveForce <= 50) {
        statusEl.textContent = 'Running Low';
        statusEl.style.color = '#ffd93d';
    } else {
        statusEl.textContent = 'Operating';
        statusEl.style.color = '#6bcf7f';
    }
}

// Generate complete verse
function generateVerse() {
    // Check motive force
    if (motiveForce <= 0) {
        const statusEl = document.getElementById('mechanism-status');
        statusEl.textContent = 'Wound Down - Rewind Required';
        statusEl.style.color = '#ff6b6b';
        return;
    }

    currentVerse.words = [];
    currentVerse.translations = [];

    // Consume motive force (weight descends)
    motiveForce -= 2;
    verseCount++;

    // Update mechanical indicators
    updateMechanicalState();

    // Generate and display words from all 6 drums with staggered animation
    for (let i = 1; i <= 6; i++) {
        setTimeout(() => {
            animateDrum(i);
            const word = generateWord(i);
            currentVerse.words.push(word.latin);
            currentVerse.translations.push(word.english);
            updateDrumDisplay(i, word);

            // Update verse display after all drums have spun
            if (i === 6) {
                setTimeout(() => {
                    updateVerseDisplay();
                }, 300);
            }
        }, (i - 1) * 100);
    }
}

// Rewind the machine (restore motive force)
function rewindMachine() {
    motiveForce = 100;
    verseCount = 0;
    updateMechanicalState();

    const statusEl = document.getElementById('mechanism-status');
    statusEl.textContent = 'Rewound - Ready';
    statusEl.style.color = '#6bcf7f';

    setTimeout(() => {
        generateVerse();
    }, 500);
}

// Update the main verse display
function updateVerseDisplay() {
    const verseElement = document.getElementById('verse-display');
    verseElement.textContent = currentVerse.words.join(' ');

    // Add a subtle fade-in effect
    verseElement.style.opacity = '0';
    setTimeout(() => {
        verseElement.style.transition = 'opacity 0.5s ease-in';
        verseElement.style.opacity = '1';
    }, 50);
}

// Initialize on page load
window.addEventListener('DOMContentLoaded', () => {
    generateVerse();
});
