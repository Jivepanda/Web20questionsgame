
// turn the Excel table into THINGS 

const THINGS = THINGS_TABLE.map(([name, row]) => {
    const cells = row.split(',');
    const answers = {};
    QUESTIONS.forEach((q, i) => {
        const c = (cells[i] || '').trim().toUpperCase();
        answers[q.key] = c === 'Y' ? 1 : c === 'N' ? -1 : 0;
    });
    return { thing: name, answers };
});

// type checkData() in the console to find things Jive might mix up
function checkData() {
    const close = [];
    for (let i = 0; i < THINGS.length; i++) {
        for (let j = i + 1; j < THINGS.length; j++) {
            let diff = 0;
            QUESTIONS.forEach(q => {
                diff += Math.abs(THINGS[i].answers[q.key] - THINGS[j].answers[q.key]) / 2;
            });
            if (diff < 2) close.push(THINGS[i].thing + ' & ' + THINGS[j].thing + ' (' + diff + ')');
        }
    }
    console.log(THINGS.length + ' things, ' + QUESTIONS.length + ' questions');
    console.log(close.length ? 'Look-alikes:\n' + close.join('\n') : 'No look-alikes 🎉');
}

console.log(THINGS);

// Load things the panda learned in earlier games
function loadLearned() {
    try {
        return JSON.parse(localStorage.getItem('panda-learned')) || [];
    } catch (e) {
        return [];
    }
}
let learned = loadLearned();

learned.forEach(l => {
    const existing = THINGS.find(t => t.thing.toLowerCase() === l.thing.toLowerCase());
    if (existing) {
        Object.assign(existing.answers, l.answers);  // update a thing it already knew
    } else {
        THINGS.push({ thing: l.thing, answers: { ...l.answers } });  // brand new thing
    }
});

// Game logic
let askedQuestions = [];    // things the panda has asked about
let currentQuestion = null; // the question it's asking right now
let wrongGuesses = [];      // things the panda guessed wrong
let currentGuess = null;    // the thing it's guessing right now
let mode = 'intro';        // 'intro', 'asking', 'guessing', 'won' or 'lost'
let jiveWins = 0;     // this session only (gone on refresh)
let playerWins = 0;

// ---- Jive's personality ----
// {thing} and {n} get swapped for the real thing / number when Jive talks
const JIVE_SAYS = {
    intro: [
        "Think of an animal, food, thing or place… keep it secret! Hit start when you're ready to jive.",
        "Alright, groovy human. Think of something, anything! My bamboo-powered brain is warming up.",
        "Shhh… think of something and don't tell me. My panda senses are tingling already.",
        "Pick a thing, any thing! Animal, food, object or place. Press start and let's boogie.",
        "Think of something good… no, not bamboo, that's too easy. Ready? Press start!",
    ],
    thinking: [   // stuck on the front of questions now and then
        '', '', '', '',
        'Hmm… ',
        'Ooh, okay… ',
        'Right, right… ',
        'Interesting! ',
        'Let me groove on that… ',
    ],
    guess: [
        "I've got a feeling in my fluffy bones… is it {thing}?",
        "Drumroll please… 🥁 is it {thing}?",
        "My bamboo brain says… {thing}! Am I right?",
        "Is it… {thing}? Tell me I'm a genius.",
        "I'm 99% sure (okay, maybe 70%)… is it {thing}?",
    ],
    guessAgain: [   // after a wrong guess
        "Oops, missed a step! Is it {thing} then?",
        "Okay, that was a warm-up. Is it {thing}?",
        "Wrong move, but I'm still dancing! How about {thing}?",
        "Pfft, everyone knows I meant {thing}. Right?",
    ],
    win: [
        "YES! Got it in {n}! Time for the panda dance! 🐼",
        "Boom! {n} questions! Bamboo for everyone!",
        "Ha! Took me just {n}. I am the Jive master!",
        "Nailed it in {n}! Somebody give this panda a trophy.",
        "Woohoo! {n} questions and I'm grooving! 🎉",
    ],
    outOfQuestions: [
        "Twenty questions and I'm all danced out! What was it?",
        "You beat me! My bamboo brain is empty. What were you thinking of?",
        "I'm stumped like a tree stump. Tell me, what was it?",
    ],
    giveUp: [
        "I give up! You out-grooved me. What was it?",
        "Every guess was wrong?! My fur is in a frizz. What was it?",
        "Okay okay, you win. Teach me, wise one, what was it?",
    ],
    learned: [
        "Ooh, {thing}! Saving that in my bamboo brain 🧠",
        "{thing}! Of course! I'll get you next time…",
        "Noted! {thing} is now in the Jive library.",
        "{thing}? Groovy. I won't forget that one.",
    ],
};

// pick a random line and fill in the blanks
function jiveSays(type, values = {}) {
    const lines = JIVE_SAYS[type];
    let line = lines[Math.floor(Math.random() * lines.length)];
    Object.entries(values).forEach(([key, value]) => {
        line = line.split('{' + key + '}').join(value);
    });
    return line;
}
//score
function score(t) {
    if (wrongGuesses.includes(t.thing)) return 0;
    let points = 1;
    askedQuestions.forEach(({ key, answer }) => {
        points = points * (1 + answer * (t.answers[key] || 0) * 0.8);
    });
    return points;
}

// Function to get the next question
function getNextQuestion() {
    const remainingQuestions = QUESTIONS.filter(q => !askedQuestions.some(aq => aq.key === q.key));
    if (remainingQuestions.length === 0) {
        return null;
    }

    // add up how likely everything is right now
    const total = THINGS.reduce((sum, t) => sum + score(t), 0);

    let bestQuestion = null;
    let bestBalance = -1;

    remainingQuestions.forEach(q => {
        // how much of the likelihood says "yes" to this question?
        const yesWeight = THINGS
            .filter(t => t.answers[q.key] === 1)
            .reduce((sum, t) => sum + score(t), 0);

        const yesFraction = yesWeight / total;                  // 0 to 1
        const balance = Math.min(yesFraction, 1 - yesFraction); // 0.5 = perfect split

        // tiny random nudge so equal questions don't always come in the same order
        const nudged = balance + Math.random() * 0.01;

        if (nudged > bestBalance) {
            bestBalance = nudged;
            bestQuestion = q;
        }
    });

    if (bestBalance < 0.03) return null;  // if the best question is too unbalanced, give up and guess instead
    return bestQuestion;
}

//show the top 5 in the debug box
function showScores() {
    const ranked = THINGS
        .map(t => ({ thing: t.thing, s: score(t) }))
        .sort((a, b) => b.s - a.s)
        .slice(0, 5);
    document.getElementById('debug').textContent =
        ranked.map(r => r.thing + ': ' + r.s.toFixed(2)).join('\n');
}

//show teach form when Jive Looses
function showTeachForm() {
    document.getElementById('teachForm').hidden = false;
    showGameOver();
    document.getElementById('teachInput').focus();
}

//teach Jive
function teach(name) {
    name = name.trim();
    if (!name) return;
    name = name[0].toUpperCase() + name.slice(1);

    learn(name);

    document.querySelector('.bubble').textContent = jiveSays('learned', { thing: name })
    setMood('happy');
    document.getElementById('teachForm').hidden = true;
}

    // remember this game's answers for a thing (used on wins AND losses)
    function learn(name) {
        // the answers from this game: 1 = yes, -1 = no ("Don't know" is skipped)
        const newAnswers = {};
        askedQuestions.forEach(({ key, answer }) => {
            if (answer > 0) newAnswers[key] = 1;
            if (answer < 0) newAnswers[key] = -1;
        });

        // update the game's knowledge
        let t = THINGS.find(t => t.thing.toLowerCase() === name.toLowerCase());
        if (!t) {
            t = { thing: name, answers: {} };
            THINGS.push(t);
        }
        Object.assign(t.answers, newAnswers);

        // update the saved list
        let l = learned.find(l => l.thing.toLowerCase() === name.toLowerCase());
        if (!l) {
            l = { thing: name, answers: {} };
            learned.push(l);
        }
        Object.assign(l.answers, newAnswers);
        try {
            localStorage.setItem('panda-learned', JSON.stringify(learned));
        } catch (e) { }

        console.log('Jive learned about ' + name + ':', newAnswers);
    }

  
// Start a fresh game
function playAgain() {
    askedQuestions = [];
    wrongGuesses = [];
    currentGuess = null;
    mode = 'asking';
    document.getElementById('teachForm').hidden = true;
    document.getElementById('playAgain').hidden = true;
    document.getElementById('teachInput').value = '';
    document.getElementById('debug').textContent = '';
    showIntro();
}

document.getElementById('teachForm').addEventListener('submit', e => {
    e.preventDefault();   // stop the page from reloading
    teach(document.getElementById('teachInput').value);
});
document.getElementById('playAgain').addEventListener('click', playAgain);

// change the panda's face: 'thinking', 'happy', 'sad' or '' (normal)
function setMood(mood) {
    document.getElementById('panda').setAttribute('class', 'panda ' + mood);
}

// fill in one dot per question used
function drawDots(used) {
    document.getElementById('dots').innerHTML =
        Array.from({ length: 20 }, (_, i) => `<i class="${i < used ? 'on' : ''}"></i>`).join('');
}

// party time (colours come from the theme in style.css)
function confetti() {
    const box = document.getElementById('confetti');
    const css = getComputedStyle(document.documentElement);
    const colours = ['--accent', '--yes', '--bubble', '--shadow', '--ink']
        .map(name => css.getPropertyValue(name).trim());
    box.innerHTML = Array.from({ length: 40 }, (_, i) =>
        `<span style="left:${Math.random() * 100}%; background:${colours[i % colours.length]}; animation-delay:${Math.random() * 0.5}s"></span>`
    ).join('');
    setTimeout(() => box.innerHTML = '', 2500);
}
// intro screen: give the player time to think
function showIntro() {
    mode = 'intro';
    setMood('');
    document.querySelector('.bubble').textContent = jiveSays('intro');
    document.querySelector('.answers').hidden = true;
    document.getElementById('startGame').hidden = false;
    document.getElementById('counter').textContent = '';
    drawDots(0);
}

// start button: hide it, show the answers, ask the first question
function startGame() {
    document.getElementById('startGame').hidden = true;
    document.querySelector('.answers').hidden = false;
    nextQuestion();
}

document.getElementById('startGame').addEventListener('click', startGame);
// add a point to 'jive' or 'player' and show it
function addPoint(who) {
    let el;
    if (who === 'jive') {
        jiveWins++;
        el = document.getElementById('jiveScore');
        el.textContent = jiveWins;
    } else {
        playerWins++;
        el = document.getElementById('playerScore');
        el.textContent = playerWins;
    }
    // restart the pop animation
    el.classList.remove('bump');
    void el.offsetWidth;
    el.classList.add('bump');
}

// game over: hide the answer buttons, show Play Again
function showGameOver() {
    document.querySelector('.answers').hidden = true;
    document.getElementById('playAgain').hidden = false;
}
//start the game
function nextQuestion() {
    const used = askedQuestions.length + wrongGuesses.length;
    const bubble = document.querySelector('.bubble');
    drawDots(used);
    //out of turns
    if (used >= 20) {
        mode = 'lost';
        addPoint('player');
        setMood('sad');
        bubble.textContent = jiveSays('outOfQuestions');
        showTeachForm();
        return;
    }
    //whos winning?
    const ranked = THINGS
        .map(t => ({ thing: t.thing, s: score(t) }))
        .sort((a, b) => b.s - a.s);
    const total = ranked.reduce((sum, r) => sum + r.s, 0);

    if (total === 0) {   // every thing has been guessed wrong
        mode = 'lost';
        addPoint('player');
        setMood('sad');
        bubble.textContent = jiveSays('giveUp');
        showTeachForm();
        return;
    }
    const leader = ranked[0];
    const confidence = leader.s / total;
    currentQuestion = getNextQuestion();
    const sureEnough = confidence > 0.7 && askedQuestions.length >= 4;
    const lastTurn = used === 19;

    if (sureEnough || lastTurn || currentQuestion === null) {
        mode = 'guessing';
        setMood('');
        currentGuess = leader.thing;
        const guessType = wrongGuesses.length > 0 ? 'guessAgain' : 'guess';
        bubble.textContent = jiveSays(guessType, { thing: currentGuess });
    } else {
        mode = 'asking';
        setMood('thinking');
        bubble.textContent = jiveSays('thinking') + currentQuestion.question;
    }

    document.getElementById('counter').textContent =
        'Question ' + (used + 1) + ' of 20';
}

//button click event listener
document.querySelectorAll('.answers button').forEach(btn => {
    btn.addEventListener('click', () => {
        const answer = Number(btn.dataset.answer);

        if (mode === 'asking') {
            askedQuestions.push({ key: currentQuestion.key, answer: answer });
        } else if (mode === 'guessing') {
            if (answer > 0) {   // Yes or Probably = got it!
                mode = 'won';
                const used = askedQuestions.length + wrongGuesses.length + 1;
                document.querySelector('.bubble').textContent = jiveSays('win', { n: used })
                learn(currentGuess);          //remembes this game's answers
                addPoint('jive');
                setMood('happy');
                drawDots(used);
                confetti();
                showGameOver();
                return;
            }
            wrongGuesses.push(currentGuess);   // wrong, knock it out
        } else {
            return;   // game over, ignore clicks
        }

        showScores();
        nextQuestion();
    });
});

showIntro();