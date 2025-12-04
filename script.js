// ===== Grammar Builder Application =====

// State management
const state = {
    verb: null,
    tense: null,
    structure: null
};

// Verb conjugation data
const verbData = {
    be: {
        base: 'be',
        presentSimple: { I: 'am', you: 'are', he: 'is', we: 'are' },
        presentParticiple: 'being',
        pastSimple: { I: 'was', you: 'were', he: 'was', we: 'were' },
        pastParticiple: 'been'
    },
    have: {
        base: 'have',
        presentSimple: { I: 'have', you: 'have', he: 'has', we: 'have' },
        presentParticiple: 'having',
        pastSimple: { I: 'had', you: 'had', he: 'had', we: 'had' },
        pastParticiple: 'had'
    },
    go: {
        base: 'go',
        presentSimple: { I: 'go', you: 'go', he: 'goes', we: 'go' },
        presentParticiple: 'going',
        pastSimple: { I: 'went', you: 'went', he: 'went', we: 'went' },
        pastParticiple: 'gone'
    },
    play: {
        base: 'play',
        presentSimple: { I: 'play', you: 'play', he: 'plays', we: 'play' },
        presentParticiple: 'playing',
        pastSimple: { I: 'played', you: 'played', he: 'played', we: 'played' },
        pastParticiple: 'played'
    },
    study: {
        base: 'study',
        presentSimple: { I: 'study', you: 'study', he: 'studies', we: 'study' },
        presentParticiple: 'studying',
        pastSimple: { I: 'studied', you: 'studied', he: 'studied', we: 'studied' },
        pastParticiple: 'studied'
    },
    eat: {
        base: 'eat',
        presentSimple: { I: 'eat', you: 'eat', he: 'eats', we: 'eat' },
        presentParticiple: 'eating',
        pastSimple: { I: 'ate', you: 'ate', he: 'ate', we: 'ate' },
        pastParticiple: 'eaten'
    },
    read: {
        base: 'read',
        presentSimple: { I: 'read', you: 'read', he: 'reads', we: 'read' },
        presentParticiple: 'reading',
        pastSimple: { I: 'read', you: 'read', he: 'read', we: 'read' },
        pastParticiple: 'read'
    },
    write: {
        base: 'write',
        presentSimple: { I: 'write', you: 'write', he: 'writes', we: 'write' },
        presentParticiple: 'writing',
        pastSimple: { I: 'wrote', you: 'wrote', he: 'wrote', we: 'wrote' },
        pastParticiple: 'written'
    },
    work: {
        base: 'work',
        presentSimple: { I: 'work', you: 'work', he: 'works', we: 'work' },
        presentParticiple: 'working',
        pastSimple: { I: 'worked', you: 'worked', he: 'worked', we: 'worked' },
        pastParticiple: 'worked'
    },
    sleep: {
        base: 'sleep',
        presentSimple: { I: 'sleep', you: 'sleep', he: 'sleeps', we: 'sleep' },
        presentParticiple: 'sleeping',
        pastSimple: { I: 'slept', you: 'slept', he: 'slept', we: 'slept' },
        pastParticiple: 'slept'
    }
};

// Subject for sentences (using "She" as default third person)
const subject = 'She';
const subjectKey = 'he'; // for conjugation lookup

// DOM Elements
const verbsList = document.getElementById('verbs-list');
const tenseList = document.getElementById('tense-list');
const structureList = document.getElementById('structure-list');
const resultBox = document.getElementById('result-box');
const verbTag = document.getElementById('verb-tag');
const tenseTag = document.getElementById('tense-tag');
const structureTag = document.getElementById('structure-tag');
const resetBtn = document.getElementById('reset-btn');

// Initialize event listeners
function init() {
    // Verb buttons
    verbsList.querySelectorAll('.option-btn').forEach(btn => {
        btn.addEventListener('click', () => selectOption('verb', btn));
    });

    // Tense buttons
    tenseList.querySelectorAll('.option-btn').forEach(btn => {
        btn.addEventListener('click', () => selectOption('tense', btn));
    });

    // Structure buttons
    structureList.querySelectorAll('.option-btn').forEach(btn => {
        btn.addEventListener('click', () => selectOption('structure', btn));
    });

    // Random buttons
    document.querySelectorAll('.random-btn').forEach(btn => {
        btn.addEventListener('click', () => randomSelect(btn));
    });

    // Reset button
    resetBtn.addEventListener('click', resetAll);
}

// Handle random selection
function randomSelect(btn) {
    const targetId = btn.dataset.target;
    const targetList = document.getElementById(targetId);
    const options = targetList.querySelectorAll('.option-btn');

    // Add animation to button
    btn.classList.add('animating');
    setTimeout(() => btn.classList.remove('animating'), 300);

    // Get random option
    const randomIndex = Math.floor(Math.random() * options.length);
    const randomOption = options[randomIndex];

    // Determine the type based on list id
    let type;
    if (targetId === 'verbs-list') {
        type = 'verb';
    } else if (targetId === 'tense-list') {
        type = 'tense';
    } else {
        type = 'structure';
    }

    // Select the random option
    selectOption(type, randomOption);
}

// Handle option selection
function selectOption(type, btn) {
    const list = btn.parentElement;

    // Remove selection from siblings
    list.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));

    // Add selection to clicked button
    btn.classList.add('selected');

    // Update state
    state[type] = btn.dataset.value;

    // Update tags
    updateTags();

    // Generate sentence if all selected
    generateSentence();
}

// Update selection tags
function updateTags() {
    // Verb tag
    if (state.verb) {
        verbTag.classList.add('active');
        verbTag.querySelector('.tag-value').textContent = capitalizeFirst(state.verb);
    } else {
        verbTag.classList.remove('active');
        verbTag.querySelector('.tag-value').textContent = 'Not selected';
    }

    // Tense tag
    if (state.tense) {
        tenseTag.classList.add('active');
        tenseTag.querySelector('.tag-value').textContent = formatTenseName(state.tense);
    } else {
        tenseTag.classList.remove('active');
        tenseTag.querySelector('.tag-value').textContent = 'Not selected';
    }

    // Structure tag
    if (state.structure) {
        structureTag.classList.add('active');
        structureTag.querySelector('.tag-value').textContent = capitalizeFirst(state.structure.replace('-', ' '));
    } else {
        structureTag.classList.remove('active');
        structureTag.querySelector('.tag-value').textContent = 'Not selected';
    }
}

// Format tense name for display
function formatTenseName(tense) {
    return tense.split('-').map(word => capitalizeFirst(word)).join(' ');
}

// Capitalize first letter
function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// Generate the sentence
function generateSentence() {
    if (!state.verb || !state.tense || !state.structure) {
        resultBox.innerHTML = '<p class="placeholder-text">Select options from all three columns to generate your sentence...</p>';
        resultBox.classList.remove('has-sentence');
        return;
    }

    const verb = verbData[state.verb];
    let sentence = '';

    switch (state.tense) {
        case 'present-simple':
            sentence = buildPresentSimple(verb, state.structure);
            break;
        case 'present-continuous':
            sentence = buildPresentContinuous(verb, state.structure);
            break;
        case 'past-simple':
            sentence = buildPastSimple(verb, state.structure);
            break;
        case 'past-continuous':
            sentence = buildPastContinuous(verb, state.structure);
            break;
        case 'future-simple':
            sentence = buildFutureSimple(verb, state.structure);
            break;
        case 'future-continuous':
            sentence = buildFutureContinuous(verb, state.structure);
            break;
        case 'present-perfect':
            sentence = buildPresentPerfect(verb, state.structure);
            break;
        case 'past-perfect':
            sentence = buildPastPerfect(verb, state.structure);
            break;
    }

    resultBox.innerHTML = `<p class="generated-sentence">${sentence}</p>`;
    resultBox.classList.add('has-sentence');
}

// Build Present Simple
function buildPresentSimple(verb, structure) {
    const mainVerb = verb.presentSimple[subjectKey];

    switch (structure) {
        case 'affirmative':
            return `${subject} ${mainVerb}.`;
        case 'negative':
            if (verb.base === 'be') {
                return `${subject} ${mainVerb} not.`;
            }
            return `${subject} does not ${verb.base}.`;
        case 'question':
            if (verb.base === 'be') {
                return `${capitalizeFirst(mainVerb)} ${subject.toLowerCase()}?`;
            }
            return `Does ${subject.toLowerCase()} ${verb.base}?`;
        case 'negative-question':
            if (verb.base === 'be') {
                return `${capitalizeFirst(mainVerb)} ${subject.toLowerCase()} not?`;
            }
            return `Doesn't ${subject.toLowerCase()} ${verb.base}?`;
    }
}

// Build Present Continuous
function buildPresentContinuous(verb, structure) {
    const toBe = 'is';
    const ing = verb.presentParticiple;

    switch (structure) {
        case 'affirmative':
            return `${subject} ${toBe} ${ing}.`;
        case 'negative':
            return `${subject} ${toBe} not ${ing}.`;
        case 'question':
            return `${capitalizeFirst(toBe)} ${subject.toLowerCase()} ${ing}?`;
        case 'negative-question':
            return `${capitalizeFirst(toBe)}n't ${subject.toLowerCase()} ${ing}?`;
    }
}

// Build Past Simple
function buildPastSimple(verb, structure) {
    const pastVerb = verb.pastSimple[subjectKey];

    switch (structure) {
        case 'affirmative':
            return `${subject} ${pastVerb}.`;
        case 'negative':
            if (verb.base === 'be') {
                return `${subject} ${pastVerb} not.`;
            }
            return `${subject} did not ${verb.base}.`;
        case 'question':
            if (verb.base === 'be') {
                return `${capitalizeFirst(pastVerb)} ${subject.toLowerCase()}?`;
            }
            return `Did ${subject.toLowerCase()} ${verb.base}?`;
        case 'negative-question':
            if (verb.base === 'be') {
                return `${capitalizeFirst(pastVerb)} ${subject.toLowerCase()} not?`;
            }
            return `Didn't ${subject.toLowerCase()} ${verb.base}?`;
    }
}

// Build Past Continuous
function buildPastContinuous(verb, structure) {
    const toBe = 'was';
    const ing = verb.presentParticiple;

    switch (structure) {
        case 'affirmative':
            return `${subject} ${toBe} ${ing}.`;
        case 'negative':
            return `${subject} ${toBe} not ${ing}.`;
        case 'question':
            return `${capitalizeFirst(toBe)} ${subject.toLowerCase()} ${ing}?`;
        case 'negative-question':
            return `${capitalizeFirst(toBe)}n't ${subject.toLowerCase()} ${ing}?`;
    }
}

// Build Future Simple
function buildFutureSimple(verb, structure) {
    const base = verb.base;

    switch (structure) {
        case 'affirmative':
            return `${subject} will ${base}.`;
        case 'negative':
            return `${subject} will not ${base}.`;
        case 'question':
            return `Will ${subject.toLowerCase()} ${base}?`;
        case 'negative-question':
            return `Won't ${subject.toLowerCase()} ${base}?`;
    }
}

// Build Future Continuous
function buildFutureContinuous(verb, structure) {
    const ing = verb.presentParticiple;

    switch (structure) {
        case 'affirmative':
            return `${subject} will be ${ing}.`;
        case 'negative':
            return `${subject} will not be ${ing}.`;
        case 'question':
            return `Will ${subject.toLowerCase()} be ${ing}?`;
        case 'negative-question':
            return `Won't ${subject.toLowerCase()} be ${ing}?`;
    }
}

// Build Present Perfect
function buildPresentPerfect(verb, structure) {
    const past = verb.pastParticiple;

    switch (structure) {
        case 'affirmative':
            return `${subject} has ${past}.`;
        case 'negative':
            return `${subject} has not ${past}.`;
        case 'question':
            return `Has ${subject.toLowerCase()} ${past}?`;
        case 'negative-question':
            return `Hasn't ${subject.toLowerCase()} ${past}?`;
    }
}

// Build Past Perfect
function buildPastPerfect(verb, structure) {
    const past = verb.pastParticiple;

    switch (structure) {
        case 'affirmative':
            return `${subject} had ${past}.`;
        case 'negative':
            return `${subject} had not ${past}.`;
        case 'question':
            return `Had ${subject.toLowerCase()} ${past}?`;
        case 'negative-question':
            return `Hadn't ${subject.toLowerCase()} ${past}?`;
    }
}

// Reset all selections
function resetAll() {
    // Clear state
    state.verb = null;
    state.tense = null;
    state.structure = null;

    // Remove all selections
    document.querySelectorAll('.option-btn').forEach(btn => {
        btn.classList.remove('selected');
    });

    // Reset tags
    updateTags();

    // Reset result
    resultBox.innerHTML = '<p class="placeholder-text">Select options from all three columns to generate your sentence...</p>';
    resultBox.classList.remove('has-sentence');
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', init);
