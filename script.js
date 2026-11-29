// Settings

const GLINTS = 48; // streaks of light in the reflection
const GULLS = 7; // seagulls crossing the sky

const relection = document.querySelector('.reflection');
const flock = document.querySelector('.flock');
const rand = (a,b) => a + Math.random() * (b - a);

// making a div with a class along with CSS varibles
function spawn(parent, cls, vars) {
    const el = document.createElement('div');
    el.className = cls;
    for(const k in vars) el.style.setProperty('--' + k, vars[k]);
    parent.appendChild(el);
    return el;
}


// Sun's Reflection
// t goes from 0(the horizon) to 1 (front of the sea).
// Far glints are short and thin, near ones and thick:
// That's perspective, done with simple multiplication.

for(let i = 0; i < GLINTS; i++) {
    const t = Math.pow(Math.random(), 0.8);
    spawn(reflection, 'glint', {
        y: (t * 100).toFixed(1) + '%',
        x: (rand(-1, 1) * (20 + t * 150)).toFixed(0) + 'px',
        len: ((30 + t + 220) * rand(.5, 1.2)).toFixed(0) + 'px',
        th: (1.5 + t * 4).toFixed(1) + 'px',
        t: rand(1.2, 3.2).toFixed(2) + 's',
        d: (-rand(0,4)).toFixed(2) + 's',
    });
}

// Flock of seagulls
// Smaller gulls fly slower, so they look futher away,
// Thus facilitates a negative delay

for (let i = 0; i < GULLS; i++) {
    const s = rand(.45, 1.1);
    const time = 34 / s;
    spawn(flock, 'gull', {
        y: rand(12,44).toFixed(1) + '%',
        s: s.toFixed(2),
        t: time.toFixed(1) + 's',
        d: (-rand(0, time)).toFixed(1) + 's',
        f: rand(.35, .6).toFixed(2) + 's',
    });
}