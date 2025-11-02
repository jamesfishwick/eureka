// Mechanical UI Controller - Interpreting Mechanism
// Shows staves with alphabet strips descending onto wires

// Alphabet ordered top-to-bottom: Z at top, A at bottom
// (longer wire = shorter fall = later letter at top)
const ALPHABET = ['Z', 'Y', 'X', 'V', 'U', 'T', 'S', 'R', 'Q', 'P', 'Œ', 'O', 'N', 'M', 'L', 'K', 'J', 'I', 'H', 'G', 'F', 'E', 'D', 'C', 'B', 'Æ', 'A'];

const drums = {
    drum1: {
        latin: ["FERVIDA", "TRUCIDA", "INVIDA", "MARTIA", "TURPIA", "LURIDA", "PESSIMA", "ASPERA", "IGNEA", "ALTERA", "BARBARA", "IMPIA", "HORRIDA", "SONTIA", "BELLICA"],
        english: ["VIOLENT", "MURDEROUS", "ENVIOUS", "WARLIKE", "DISGRACEFUL", "GHASTLY", "WORST", "HARSH", "FIERY", "OTHER", "FOREIGN", "IMPIOUS", "WILD", "GUILTY", "WARLIKE"]
    },
    drum2: {
        latin: ["TELA", "NOTA", "CASTRA", "SIGNA", "REGNA", "JURA", "FACTA", "TEMPLA", "FERRA", "DAMNA", "VERBA", "FRŒNA", "VINCLA", "SACRA", "PILA", "SPONSA"],
        english: ["ARMS", "MARKS", "FORTS", "BANNERS", "KINGDOMS", "OATHS", "DEEDS", "TEMPLES", "SWORDS", "INJURY", "WORDS", "CURBS", "CHAINS", "RELIGION", "SPEARS", "COVENANTS"]
    },
    drum3: {
        latin: ["FORIS", "SUIS", "SEQUA", "PUTO", "FERIS", "PATET", "FERE", "REIS", "BONIS", "MODIS", "PALAM", "DOMI", "QUIDEM", "MALIS", "CITO", "TUIS"],
        english: ["ABROAD", "OWN", "FOLLOWING", "SPLENDID", "WILD", "LIES OPEN", "ABOUT", "DEFENDANTS", "GOOD", "WAYS", "OPENLY", "AT HOME", "INDEED", "EVILS", "SPEEDILY", "YOUR"]
    },
    drum4: {
        latin: ["PROMULGANT", "DEPROMUNT", "PORTENDUNT", "CONFIRMANT", "PRŒMONSTRANT", "CONJUNGUNT", "PROGIGNUNT", "DECIDUNT", "PRORITANT", "PRŒNARRANT", "PRODUCUNT", "DECLARANT", "CONQUIRANT", "MONSTRABUNT", "PROFUNDUNT", "CORRADUNT", "PROMITTUNT", "CASUABUNT"],
        english: ["PUBLISH", "FETCH", "PORTEND", "STRENGTHEN", "PREDICT", "JOIN TOGETHER", "BEGET", "PERISH", "RUSH FORTH", "FORETELL", "LEAD FORWARD", "DECLARE", "PROCURE", "WILL SHOW", "POUR OUT", "RAKE UP", "SEND FORTH", "WILL PLEAD"]
    },
    drum5: {
        latin: ["VULNERA", "NOMINA", "MUNERA", "TRISTIA", "TEMPORA", "AGMINA", "CRIMINÆ", "LUMINA", "PRŒLIA", "CARMINA", "VINCULA", "SPICULA", "NUBILA", "VERBERA", "FŒDERA", "JURGIA", "FULGURA", "SOMNIA", "ORGANA"],
        english: ["WOUNDS", "NAMES", "DUTIES", "SORROWS", "TIMES", "TROOPS", "CHARGES", "LIGHTS", "BATTLES", "SONGS", "BONDS", "JAVELINS", "CLOUDS", "BLOWS", "TREATIES", "QUARRELS", "LIGHTNING", "DREAMS", "ORGANS"]
    },
    drum6: {
        latin: ["SÆVA", "SENTA", "CARA", "FRIMA", "DIRA", "MŒSTA", "TORVA", "MIRA", "MALA", "NIGRA", "RARA", "MULTA", "LETHA", "QUÆDAM", "NEQUAM", "DURA", "DENSA", "CREBRA", "FUSCA", "PRAVA"],
        english: ["SAVAGE", "ROUGH", "DEAR", "EARLY", "DREADFUL", "SAD", "GRIM", "WONDERFUL", "EVIL", "BLACK", "RARE", "MANY", "DEADLY", "A CERTAIN", "WORTHLESS", "HARD", "DENSE", "FREQUENT", "DARK", "WRONG"]
    }
};

const drumLabels = ["Adjective", "Noun", "Adverb", "Verb", "Noun", "Adjective"];

// Initialize machine
let machine = new EurekaMachine(drums);
let animationFrameId = null;
let staveData = [];

// Create single stave with alphabet strip
function createStaveAssembly(drumNumber, letterIndex, letter) {
    const assembly = document.createElement('div');
    assembly.className = 'stave-assembly';

    // Alphabet strip
    const strip = document.createElement('div');
    strip.className = 'alphabet-strip';

    // Viewing slot
    const viewingSlot = document.createElement('div');
    viewingSlot.className = 'viewing-slot';
    strip.appendChild(viewingSlot);

    // Alphabet letters container
    const alphabetContainer = document.createElement('div');
    alphabetContainer.className = 'alphabet-letters';
    alphabetContainer.id = `alphabet-${drumNumber}-${letterIndex}`;

    // Create all letters
    ALPHABET.forEach(l => {
        const letterItem = document.createElement('div');
        letterItem.className = 'letter-item';
        letterItem.textContent = l;
        alphabetContainer.appendChild(letterItem);
    });

    strip.appendChild(alphabetContainer);
    assembly.appendChild(strip);

    // Wire container (fixed width) and wire indicator (variable length)
    const wireContainer = document.createElement('div');
    wireContainer.className = 'wire-container';

    const wire = document.createElement('div');
    wire.className = 'wire-indicator';
    wire.id = `wire-${drumNumber}-${letterIndex}`;

    wireContainer.appendChild(wire);
    assembly.appendChild(wireContainer);

    // Store stave data
    staveData.push({
        drumNumber,
        letterIndex,
        letter,
        alphabetElement: alphabetContainer,
        wireElement: wire
    });

    return assembly;
}

// Create word group (all staves for one drum/word)
function createWordGroup(drumNumber, word) {
    const group = document.createElement('div');
    group.className = 'word-group';

    // Label
    const label = document.createElement('div');
    label.className = 'word-label';
    label.textContent = `Drum ${drumNumber}: ${drumLabels[drumNumber - 1]}`;
    group.appendChild(label);

    // Staves container
    const stavesContainer = document.createElement('div');
    stavesContainer.className = 'staves-container';

    // Create one stave for each letter in the word
    word.split('').forEach((letter, idx) => {
        const stave = createStaveAssembly(drumNumber, idx, letter);
        stavesContainer.appendChild(stave);
    });

    group.appendChild(stavesContainer);
    return group;
}

// Initialize all drums
function initializeDrums() {
    const display = document.getElementById('drums-display');
    display.innerHTML = '';
    staveData = [];

    // Get currently selected words from machine
    const state = machine.getState();

    for (let i = 1; i <= 6; i++) {
        const drumState = state.drums[i - 1];
        const word = drumState.word;
        const wordGroup = createWordGroup(i, word);
        display.appendChild(wordGroup);
    }

    updateStavePositions();
}

// Update stave positions based on wire lengths
function updateStavePositions() {
    staveData.forEach(stave => {
        const letter = stave.letter;
        const letterIndex = ALPHABET.indexOf(letter);

        if (letterIndex !== -1) {
            // Calculate offset to show this letter in viewing window
            // Viewing window is at 50% (150px of 300px strip height)
            // Each letter is 20px tall
            const viewingWindowCenter = 150;
            const letterHeight = 20;
            const offset = -(letterIndex * letterHeight) + viewingWindowCenter - (letterHeight / 2);

            stave.alphabetElement.style.top = `${offset}px`;

            // Set wire length visually (longer wire for earlier letters)
            const wireLength = 80 - (letterIndex * 2.8);
            stave.wireElement.style.width = `${wireLength}%`;
        }
    });

    // Update verse display
    updateVerseLetters();
}

// Update the letter-by-letter verse display
function updateVerseLetters() {
    const state = machine.getState();
    const letters = state.drums.map(d => d.word[0] || '-');
    document.getElementById('verse-letters').textContent = letters.join(' ');
}

// Display generated verse
function displayVerse() {
    const verseText = machine.generatedVerse.join(' ');
    document.getElementById('verse-output').textContent = verseText;

    // Translation with English word order
    if (machine.generatedTranslations && machine.generatedTranslations.length > 0) {
        const t = machine.generatedTranslations;
        // Latin: ADJ1 NOUN1 ADV VERB NOUN2 ADJ2
        // English: ADJ1 NOUN1 ADV VERB ADJ2 NOUN2
        const englishOrder = [t[0], t[1], t[2], t[3], t[5], t[4]];
        document.getElementById('translation-output').textContent =
            '(' + englishOrder.join(' ').toLowerCase() + ')';
    }
}

// Update status display
function updateStatus(phase) {
    const statusText = document.getElementById('status-text');
    const messages = {
        'idle': 'Ready to begin cycle...',
        'spinning_drums': '⚙️ Drum kick occurring - drums rotating to select new words...',
        'dropping_staves': '⬇️ Staves descending under gravity - letters appearing in viewing windows...',
        'reading': '✓ Cycle complete - verse composed and readable'
    };
    statusText.textContent = messages[phase] || phase;
}

// Animation loop
function animate() {
    machine.tick(0.016); // ~60 FPS

    const state = machine.getState();
    updateStatus(state.phase);

    // Check if drums have changed (new words selected)
    let needsUpdate = false;
    state.drums.forEach((drumState, i) => {
        const currentWord = drumState.word;
        const displayedWord = staveData.filter(s => s.drumNumber === i + 1)
            .map(s => s.letter).join('');

        if (currentWord !== displayedWord) {
            needsUpdate = true;
        }
    });

    if (needsUpdate) {
        initializeDrums(); // Rebuild staves with new words
    }

    if (machine.isRunning) {
        animationFrameId = requestAnimationFrame(animate);
    } else {
        // Cycle complete
        if (machine.generatedVerse.length > 0) {
            displayVerse();
        }
    }
}

// Start cycle
function startCycle() {
    if (machine.startCycle()) {
        document.getElementById('start-btn').disabled = true;
        updateStatus('spinning_drums');
        animationFrameId = requestAnimationFrame(animate);

        // Re-enable after cycle
        setTimeout(() => {
            document.getElementById('start-btn').disabled = false;
        }, 5000);
    } else {
        alert('Machine wound down - please rewind!');
    }
}

// Rewind machine
function rewindMachine() {
    machine.rewind();
    initializeDrums();
    updateStatus('idle');
    document.getElementById('verse-output').textContent = 'Ready...';
    document.getElementById('translation-output').textContent = '';
}

// Initialize when page loads
window.addEventListener('DOMContentLoaded', () => {
    initializeDrums();
    updateStatus('idle');
});
