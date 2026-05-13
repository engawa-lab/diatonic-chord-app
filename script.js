const CHORDS_DATA = {
    keys: ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'],
    degrees: ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII']
};

// メジャースケールのインターバル (半音単位)
const MAJOR_SCALE_INTERVALS = [0, 2, 4, 5, 7, 9, 11];

// ダイアトニックコードのタイプ
const TRIAD_TYPES = ['', 'm', 'm', '', '', 'm', 'dim'];
const SEVENTH_TYPES = ['M7', 'm7', 'm7', 'M7', '7', 'm7', 'm7(b5)'];

class App {
    constructor() {
        this.keySelect = document.getElementById('key-select');
        this.chordTypeToggle = document.getElementById('chord-type-toggle');
        this.chordsContainer = document.getElementById('chords-container');
        this.triadLabel = document.querySelectorAll('.toggle-label')[0];
        this.seventhLabel = document.querySelectorAll('.toggle-label')[1];

        this.init();
    }

    init() {
        this.keySelect.addEventListener('change', () => this.render());
        this.chordTypeToggle.addEventListener('change', () => this.render());
        this.render();
    }

    getNotesInScale(rootNoteIndex) {
        return MAJOR_SCALE_INTERVALS.map(interval => {
            const index = (rootNoteIndex + interval) % 12;
            return CHORDS_DATA.keys[index];
        });
    }

    render() {
        const selectedKey = this.keySelect.value;
        const isSeventh = this.chordTypeToggle.checked;
        const rootIndex = CHORDS_DATA.keys.indexOf(selectedKey);

        // ラベルのスタイリング更新
        if (isSeventh) {
            this.seventhLabel.classList.add('active');
            this.triadLabel.classList.remove('active');
        } else {
            this.triadLabel.classList.add('active');
            this.seventhLabel.classList.remove('active');
        }

        const scaleNotes = this.getNotesInScale(rootIndex);
        const types = isSeventh ? SEVENTH_TYPES : TRIAD_TYPES;

        this.chordsContainer.innerHTML = '';

        scaleNotes.forEach((note, index) => {
            const chordName = `${note}${types[index]}`;
            const degree = CHORDS_DATA.degrees[index];

            const card = document.createElement('div');
            card.className = 'chord-card';
            card.innerHTML = `
                <div class="chord-degree">${degree}</div>
                <div class="chord-name">${chordName}</div>
            `;
            this.chordsContainer.appendChild(card);
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new App();
});
