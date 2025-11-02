// Eureka Machine Component System
// Models the actual physical components and their interactions

// ============================================================================
// LETTER ENCODING SYSTEM
// ============================================================================

// Latin alphabet mapping to wire lengths (A=shortest fall, Z=longest fall)
const LATIN_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZÆŒ'.split('');

class Wire {
    constructor(letter) {
        this.letter = letter;
        this.length = this.calculateLength(letter);
    }

    calculateLength(letter) {
        // Wire length determines stave fall distance
        // Longer wire = shorter fall = earlier letter
        const index = LATIN_ALPHABET.indexOf(letter);
        if (index === -1) return 15; // Default for special characters

        // Convert to wire length (arbitrary units, longer = earlier letter)
        // Max length 30 units (A), min length 5 units (Œ)
        return 30 - (index * 0.9);
    }
}

class WordEncoding {
    constructor(word) {
        this.word = word;
        this.wires = word.split('').map(letter => new Wire(letter));
    }

    getWireAtPosition(position) {
        return this.wires[position] || null;
    }
}

// ============================================================================
// DRUM SYSTEM
// ============================================================================

class Drum {
    constructor(drumNumber, wordList) {
        this.number = drumNumber;
        this.words = wordList.map(word => new WordEncoding(word));
        this.currentRotation = 0; // Degrees (0-360)
        this.rotationSpeed = 0; // Angular velocity
        this.friction = 0.15 + (Math.random() * 0.05); // Each drum has unique friction
        this.selectedWordIndex = 0;
    }

    // Calculate which word is currently positioned for selection
    getCurrentWord() {
        // Drum divided into equal segments for each word
        const segmentDegrees = 360 / this.words.length;
        const normalizedRotation = this.currentRotation % 360;
        this.selectedWordIndex = Math.floor(normalizedRotation / segmentDegrees);
        return this.words[this.selectedWordIndex];
    }

    // Apply rotational force from pawl/ratchet
    applyKickForce(force) {
        // Convert force to angular velocity
        this.rotationSpeed += force * (100 + Math.random() * 50);
    }

    // Simulate one physics tick
    tick(deltaTime) {
        // Apply friction
        this.rotationSpeed *= (1 - this.friction * deltaTime);

        // Update rotation
        this.currentRotation += this.rotationSpeed * deltaTime;

        // Clamp rotation to positive values
        if (this.currentRotation < 0) this.currentRotation = 0;

        return Math.abs(this.rotationSpeed) > 0.1; // Still moving?
    }

    // Spring-loaded roller stops drum at discrete position
    applyRollerStop() {
        const segmentDegrees = 360 / this.words.length;
        const currentSegment = Math.floor((this.currentRotation % 360) / segmentDegrees);

        // Snap to nearest segment
        this.currentRotation = currentSegment * segmentDegrees;
        this.rotationSpeed = 0;
    }
}

// ============================================================================
// STAVE SYSTEM
// ============================================================================

class Stave {
    constructor(drumNumber) {
        this.drumNumber = drumNumber;
        this.position = 0; // Vertical position (0 = top, 100 = fully descended)
        this.speed = 0;
        this.gravity = 50; // Falling acceleration
        this.currentLetter = '';
        this.wireContact = null;
    }

    // Begin descent
    release() {
        this.position = 0;
        this.speed = 0;
        this.currentLetter = '';
    }

    // Fall until hitting a wire
    fall(deltaTime, currentWire) {
        if (!currentWire) return;

        // Apply gravity
        this.speed += this.gravity * deltaTime;
        this.position += this.speed * deltaTime;

        // Check if we've hit the wire
        const wireStopPosition = currentWire.length;
        if (this.position >= wireStopPosition) {
            this.position = wireStopPosition;
            this.speed = 0;
            this.currentLetter = currentWire.letter;
        }
    }

    hasLanded() {
        return this.speed === 0 && this.position > 0;
    }
}

// ============================================================================
// GEAR & PULLEY SYSTEM
// ============================================================================

class Gear {
    constructor(teeth, radius) {
        this.teeth = teeth;
        this.radius = radius;
        this.rotation = 0;
        this.connectedGear = null;
    }

    rotate(angle) {
        this.rotation += angle;

        // Transmit rotation to connected gear
        if (this.connectedGear) {
            const ratio = this.teeth / this.connectedGear.teeth;
            this.connectedGear.rotation -= angle * ratio; // Opposite direction
        }
    }
}

class GearTrain {
    constructor() {
        // Create simplified gear train
        this.weightGear = new Gear(60, 30);      // Large gear on weight shaft
        this.intermediateGear = new Gear(20, 10); // Intermediate gear
        this.drumGear = new Gear(40, 20);        // Gear driving drums

        // Connect gears
        this.weightGear.connectedGear = this.intermediateGear;
        this.intermediateGear.connectedGear = this.drumGear;
    }

    transmitForce(weightForce) {
        // Weight pulls on gear train
        this.weightGear.rotate(weightForce);
        return this.drumGear.rotation / 10; // Convert to usable force
    }
}

// ============================================================================
// WEIGHT SYSTEM
// ============================================================================

class DescendingWeight {
    constructor(mass = 5) { // kg
        this.mass = mass;
        this.height = 100; // Starting height (cm)
        this.maxHeight = 100;
        this.velocity = 0;
    }

    descend(deltaTime) {
        if (this.height <= 0) {
            this.height = 0;
            this.velocity = 0;
            return 0;
        }

        // Calculate force from gravity
        const gravity = 9.81; // m/s²
        const force = this.mass * gravity;

        // Weight descends very slowly - should last ~50 cycles
        // Descend only 2cm per cycle (100cm / 50 cycles = 2cm)
        const descentPerTick = 0.01; // Much slower controlled descent
        this.height -= descentPerTick;

        if (this.height < 0) this.height = 0;

        return force * deltaTime; // Energy released this tick
    }

    rewind() {
        this.height = this.maxHeight;
        this.velocity = 0;
    }

    getEnergyRemaining() {
        return (this.height / this.maxHeight) * 100;
    }
}

// ============================================================================
// PAWL & RATCHET MECHANISM
// ============================================================================

class PawlRatchet {
    constructor() {
        this.engaged = false;
        this.ratchetPosition = 0;
    }

    engage() {
        this.engaged = true;
    }

    disengage() {
        this.engaged = false;
    }

    // Generate kick force with mechanical variation
    generateKickForce() {
        if (!this.engaged) return 0;

        // Variable engagement based on mechanical factors
        const baseForce = 0.7 + (Math.random() * 0.6);
        const temperatureEffect = 1.0 + ((Math.random() - 0.5) * 0.1);
        const wearEffect = 0.9 + (Math.random() * 0.2);

        return baseForce * temperatureEffect * wearEffect;
    }
}

// ============================================================================
// MAIN MACHINE ASSEMBLY
// ============================================================================

class EurekaMachine {
    constructor(wordData) {
        // Create 6 drums with word data
        this.drums = [];
        for (let i = 0; i < 6; i++) {
            const drumWords = wordData[`drum${i + 1}`].latin;
            this.drums.push(new Drum(i + 1, drumWords));
        }

        // Store translations if provided
        this.drumTranslations = wordData;

        // Create 6 staves (one per drum)
        this.staves = this.drums.map((_, i) => new Stave(i + 1));

        // Mechanical components
        this.weight = new DescendingWeight();
        this.gearTrain = new GearTrain();
        this.pawlRatchets = this.drums.map(() => new PawlRatchet());

        // Machine state
        this.isRunning = false;
        this.currentPhase = 'idle'; // idle, spinning_drums, dropping_staves, reading
        this.generatedVerse = [];
        this.generatedTranslations = [];
    }

    // Start a verse generation cycle
    startCycle() {
        if (this.weight.height <= 0) {
            console.log('Machine wound down - rewind required');
            return false;
        }

        this.isRunning = true;
        this.currentPhase = 'spinning_drums';
        this.generatedVerse = [];

        // Engage all pawls
        this.pawlRatchets.forEach(pawl => pawl.engage());

        return true;
    }

    // Physics simulation tick
    tick(deltaTime = 0.016) { // ~60 FPS
        if (!this.isRunning) return;

        switch (this.currentPhase) {
            case 'spinning_drums':
                this.tickDrumSpinning(deltaTime);
                break;
            case 'dropping_staves':
                this.tickStaveDropping(deltaTime);
                break;
            case 'reading':
                this.readVerse();
                this.currentPhase = 'idle';
                this.isRunning = false;
                break;
        }
    }

    tickDrumSpinning(deltaTime) {
        // Weight descends, providing energy
        const energy = this.weight.descend(deltaTime);

        // Gear train transmits force
        const force = this.gearTrain.transmitForce(energy);

        // Apply kick force to each drum via pawl/ratchet
        let allStopped = true;
        this.drums.forEach((drum, i) => {
            // First tick: apply kick
            if (drum.rotationSpeed === 0) {
                const kickForce = this.pawlRatchets[i].generateKickForce();
                drum.applyKickForce(kickForce);
            }

            // Simulate drum physics
            const stillMoving = drum.tick(deltaTime);
            if (stillMoving) {
                allStopped = false;
            }
        });

        // All drums stopped?
        if (allStopped) {
            // Apply roller stops to snap to positions
            this.drums.forEach(drum => drum.applyRollerStop());

            // Disengage pawls
            this.pawlRatchets.forEach(pawl => pawl.disengage());

            // Move to next phase
            this.currentPhase = 'dropping_staves';
            this.staves.forEach(stave => stave.release());
        }
    }

    tickStaveDropping(deltaTime) {
        let allLanded = true;

        this.staves.forEach((stave, i) => {
            const drum = this.drums[i];
            const currentWord = drum.getCurrentWord();

            // Get wire for current letter position in word
            const letterPosition = this.generatedVerse.filter((_, idx) => idx === i).length;
            const currentWire = currentWord.getWireAtPosition(letterPosition);

            if (currentWire && !stave.hasLanded()) {
                stave.fall(deltaTime, currentWire);
                allLanded = false;
            }
        });

        if (allLanded) {
            this.currentPhase = 'reading';
        }
    }

    readVerse() {
        this.generatedVerse = this.drums.map((drum, i) => {
            const word = drum.getCurrentWord();
            return word.word;
        });

        // Also store translations if available
        this.generatedTranslations = [];
        if (this.drumTranslations) {
            this.generatedTranslations = this.drums.map((drum, i) => {
                const drumKey = `drum${i + 1}`;
                const wordIndex = drum.selectedWordIndex;
                return this.drumTranslations[drumKey].english[wordIndex];
            });
        }
    }

    rewind() {
        this.weight.rewind();
        this.currentPhase = 'idle';
        this.isRunning = false;
    }

    getState() {
        return {
            isRunning: this.isRunning,
            phase: this.currentPhase,
            weightEnergy: this.weight.getEnergyRemaining(),
            verse: this.generatedVerse,
            drums: this.drums.map(d => ({
                rotation: d.currentRotation,
                speed: d.rotationSpeed,
                word: d.getCurrentWord().word
            })),
            staves: this.staves.map(s => ({
                position: s.position,
                letter: s.currentLetter,
                landed: s.hasLanded()
            }))
        };
    }
}
