// Settings

const GLINTS = 48; // streaks of light in the reflection
const GULLS = 21; // seagulls crossing the sky

const reflection = document.querySelector('.reflection');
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



// FLOCK OF 21 SEAGULLS - HEART FORMATION

// Generate the birds and guide them into a heart

const heartBirds = [];

for (let i = 0; i < GULLS; i++) {

    // Different sizes create a sense of distance
    const s = rand(0.65, 0.95);

    // Create each seagull
    const bird = spawn(flock, 'gull', {
        s: s.toFixed(2),
        f: rand(0.4, 0.6).toFixed(2) + 's'
    });

    // Begin at a scattered position in the sky
    const startX = rand(-10, 110);
    const startY = rand(8, 48);

    bird.style.left = startX + '%';
    bird.style.top = startY + '%';

    // Calculate a point along the heart outline
    const angle = (Math.PI * 2 * i) / GULLS;

    const heartX = 16 * Math.pow(Math.sin(angle), 3);

    const heartY =
        13 * Math.cos(angle)
        - 5 * Math.cos(2 * angle)
        - 2 * Math.cos(3 * angle)
        - Math.cos(4 * angle);

    // Convert heart coordinates into screen positions
    const heartWidth = window.innerWidth < 600 ? 68 : 48;

    const targetX = 50 + (heartX / 32) * heartWidth;

    // Orientation display of heart
    const heartTop = 12;
    const heartBottom = -17;

    const normalizedY =
        (heartTop - heartY) / (heartTop - heartBottom);

    const targetY = 23 + normalizedY * 29;

    // SLight curved flight path for every bird
    const arc = (i % 2 === 0 ? -1 : 1) * rand(3, 7);

    const midX = (startX + targetX) / 2 + arc;
    const midY = (startY + targetY) / 2 - rand(5, 10);

    heartBirds.push({
        bird,
        startX,
        startY,
        midX,
        midY,
        targetX,
        targetY
    });
}
// Allow the birds to appear in their starting positions before beginning their journey into the heart. 
// thus becoming SYNCHRONISED HEART FLIGHT

requestAnimationFrame(() => {

    setTimeout(() => {

        heartBirds.forEach((item, index) => {

            const {
                bird,
                startX,
                startY,
                midX,
                midY,
                targetX,
                targetY
            } = item;

            // Prevent the old CSS transition interfering
            bird.style.transition = 'none';

            // Animate each bird along a gentle curved path
            const flight = bird.animate([

                {
                    left: startX + '%',
                    top: startY + '%',
                    offset: 0
                },

                {
                    left: midX + '%',
                    top: midY + '%',
                    offset: 0.55
                },

                {
                    left: targetX + '%',
                    top: targetY + '%',
                    offset: 1
                }

            ], {
                duration: 5200,
                delay: index * 35,
                easing: 'cubic-bezier(0.22, 0.75, 0.25, 1)',
                fill: 'forwards'
            });

            // Keep the final position after the flight finishes
            flight.onfinish = () => {
                bird.style.left = targetX + '%';
                bird.style.top = targetY + '%';
                flight.cancel();
            };

        });

    }, 700);

});



// REVEAL THE BIRTHDAY MESSAGE

// Waits until the birds have settled into their heart formation before revealing the message.

setTimeout(() => {

    const birthdayMessage =
        document.querySelector('.birthday-message');

    if (birthdayMessage) {
        birthdayMessage.classList.add('show-message');
    }

}, 6000); //  6.0 millisecond delay allowing the birds time to reach their heart formation before the message displays

// Create one golden firework
function createFirework(x, y) {
  const fireworks = document.querySelector('.fireworks');
  if (!fireworks) return;

  const burst = document.createElement('div');
  burst.className = 'firework-burst';
  burst.style.left = x + '%';
  burst.style.top = y + '%';

  const sparkCount = 22;

  for (let i = 0; i < sparkCount; i++) {
    const spark = document.createElement('span');
    spark.className = 'firework-spark';

    const angle = (Math.PI * 2 * i) / sparkCount;
    const distance = rand(24, 55);

    spark.style.setProperty('--dx',
      Math.cos(angle) * distance + 'px');

    spark.style.setProperty('--dy',
      Math.sin(angle) * distance + 'px');

    burst.appendChild(spark);
  }

  fireworks.appendChild(burst);

  setTimeout(() => burst.remove(), 1700);
}

// Continuous fireworks after the birthday message appears
function startContinuousFireworks() {
  const positions = [
    [12, 34],
    [88, 34],
    [18, 48],
    [82, 48],
    [10, 55],
    [90, 55]
  ];

  let index = 0;

  function launchNextFirework() {
    const [x, y] = positions[index];

    createFirework(x, y);

    index = (index + 1) % positions.length;

    // Random pause makes the fireworks feel natural
    setTimeout(launchNextFirework, rand(500, 1100));
  }

  launchNextFirework();
}

// Wait until the birthday message has appeared
setTimeout(() => {
  startContinuousFireworks();
}, 10200);