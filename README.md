# Eureka - Latin Verse Machine Simulation

A digital recreation of John Clark's **Eureka** (1830-1845), the mechanical Latin verse automaton exhibited at the Egyptian Hall, Piccadilly, London in 1845.

## About the Original Machine

Eureka was a mechanical device that used a system of levers, pulleys, and cogs to generate Latin hexameter poetry. The machine was purely created for academic interest and curiosity, embodying the Victorian fascination with technological innovation.

**Key Facts:**
- Built by John Clark (member of the Clarks shoemaking family) between 1830-1845
- Generates six-word Latin hexameter verses
- Originally featured music and possibly a coin-operated mechanism
- Exhibited at the Egyptian Hall in 1845 with great success

## This Simulation

This web-based simulation recreates the verse generation mechanism of the original Eureka machine with authentic mechanical behavior. Unlike simple random generation, this simulation models the actual physical processes of the Victorian automaton.

### Authentic Mechanical Features

- **6 Word Drums**: Each position in the hexameter has its own set of Latin words encoded as the original used wire lengths
- **Mechanical Randomness**: Not pure mathematical random - simulates physical factors like friction, temperature variation, and momentum that affected the original machine's drum rotation
- **Weight-Driven Operation**: Descending weight provides motive force that depletes with each verse generation
- **Pawl & Ratchet Simulation**: Each drum receives a variable "kick" force and spins until stopped by a spring-loaded roller
- **Winding Down**: After ~50 verses, the machine requires rewinding (just like the original)
- **Animated Interface**: Visual feedback showing drum rotation and mechanical state
- **Translations**: English translations provided for each Latin word
- **Responsive Design**: Works on desktop, tablet, and mobile devices

### How It Works (Like the Original)

The original Eureka encoded words as **rigid metal wires of different lengths** on six wooden drums. When activated:

1. A **descending lead weight** powered the mechanism via gears and pulleys
2. A **pawl engaged a ratchet** to spin each drum with variable force
3. **Wooden staves descended** onto the wires, with wire length determining which letter appeared
4. A **spring-loaded roller** stopped each drum at a discrete position
5. Physical factors (friction, temperature, momentum) created **mechanically random** selection

This simulation recreates that process digitally:
- Each drum has simulated friction and momentum
- Kick force varies (like the pawl engagement)
- Environmental factors affect rotation (temperature, friction variation)
- Drums stop at discrete positions (ratchet mechanism)
- Previous rotations affect future behavior (mechanical state persistence)

### Technical Implementation

- **Mechanical Physics Engine**: Simulates friction, momentum, kick force, and environmental variations
- **Word Database**: 6 drums containing authentic Latin words from the original machine
- **Motive Force System**: Tracks descending weight energy depletion
- **State Persistence**: Drums maintain momentum and friction effects between generations
- **UI**: Victorian-inspired design with golden accents and smooth animations

## Usage

### Running Locally

1. Clone or download this repository
2. Open `index.html` in any modern web browser
3. Click "Generate Verse" to create new Latin hexameter verses

Alternatively, serve via a local web server:

```bash
# Python 3
python3 -m http.server 8000

# Then visit http://localhost:8000
```

### Files

- `index.html` - Main page with Victorian-inspired styling
- `eureka.js` - Verse generation logic and drum data
- `README.md` - This file

## Word Drums

The machine uses six "drums", each containing Latin words that fit specific positions in a hexameter verse:

1. **Drum I** (15 words): Adjectives (MARTIA, TURPIA, LURIDA, etc.)
2. **Drum II** (16 words): Nouns (CASTRA, SIGNA, REGNA, etc.)
3. **Drum III** (17 words): Adverbs/Adjectives (PALAM, DOMI, QUIDEM, etc.)
4. **Drum IV** (18 words): Verbs (PRŒNARRANT, PRODUCUNT, etc.)
5. **Drum V** (19 words): Nouns (AGMINA, CRIMINÆ, LUMINA, etc.)
6. **Drum VI** (20 words): Adjectives (MALA, NIGRA, RARA, etc.)

## Latin Hexameter

A hexameter is a line of verse consisting of six metrical feet. The original Eureka was designed to generate verses following the constraints of Latin quantitative meter, where syllables are measured by duration (long/short) rather than accent.

## Learn More

- [Poetry by Numbers Project](https://poetrybynumbers.exeter.ac.uk/eureka/)
- [About John Clark](https://poetrybynumbers.exeter.ac.uk/history/johnclark/)
- [About Hexameters](https://poetrybynumbers.exeter.ac.uk/history/hexameters/)
- [About Victorian Automata](https://poetrybynumbers.exeter.ac.uk/history/automata/)

## Credits

This digital simulation is inspired by the University of Exeter's "Poetry by Numbers" project, which documented and restored the original Eureka machine.

**Original Inventor**: John Clark (1785-1853)
**Simulation Created**: 2025
**Historical Context**: Victorian era mechanical verse generation

---

*"The Hexameter Automaton bears some affinity to an animated being. It possesses a material and an immaterial part, a corporeal and an incorporeal power."* - John Clark
