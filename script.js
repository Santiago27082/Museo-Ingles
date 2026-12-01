// HISTORICAL ROOMS

const rooms = [

    // 1945 - ENIAC

    {
        year: '1945',
        name: 'ENIAC',
        tag: 'The electronic giant',
        type: 'Electronic digital computer',

        description: 'ENIAC was completed in 1945 at the University of Pennsylvania and publicly introduced in 1946. Designed by J. Presper Eckert and John Mauchly, it was built to calculate artillery firing tables. It filled a large room and used thousands of vacuum tubes.',

        components: [
            [
                'Vacuum tubes',
                'Electronic switches that represented and processed signals. ENIAC used about 18,000.'
            ],
            [
                'Accumulators',
                'Circuits that stored numbers and performed arithmetic operations.'
            ],
            [
                'Plugboards and switches',
                'Used to configure operations and control the machine for a task.'
            ],
            [
                'Punched cards',
                'Used to prepare and transfer data for processing.'
            ]
        ],

        challenge: {
            q: 'Which component acted as an electronic switch in ENIAC?',

            options: [
                'Vacuum tube',
                'Hard disk',
                'Microprocessor'
            ],

            correct: 0,

            why: 'Correct! ENIAC relied on thousands of vacuum tubes as electronic switching elements.'
        },

        mission: 'Configure a giant electronic calculator: identify the technology that made ENIAC process calculations electronically.'
    },

    // 1947 - THE TRANSISTOR

    {
        year: '1947',
        name: 'THE TRANSISTOR',
        tag: 'A smaller electronic switch',
        type: 'Semiconductor breakthrough',

        description: 'In December 1947, John Bardeen and Walter Brattain, working at Bell Labs under William Shockley, demonstrated the point-contact transistor. It could amplify signals and switch electrical current. It was not a computer, but it became a key building block for smaller, more reliable electronic devices.',

        components: [
            [
                'Semiconductor crystal',
                'The material at the heart of the transistor, used to control electrical current.'
            ],
            [
                'Emitter contact',
                'One contact used to inject charge carriers in transistor operation.'
            ],
            [
                'Collector contact',
                'A contact that collects charge carriers.'
            ],
            [
                'Base / control region',
                'The control input that changes how much current flows through the device.'
            ]
        ],

        challenge: {
            q: 'Why was the transistor important for future computers?',

            options: [
                'It made computers larger',
                'It could replace bulky vacuum tubes with smaller switches',
                'It stored data on paper'
            ],

            correct: 1,

            why: 'Exactly. Transistors were smaller, used less power, and were more durable than vacuum tubes.'
        },

        mission: 'Discover the tiny component that helped make future computers smaller and more dependable.'
    },

    // 1949 - EDSAC

    {
        year: '1949',
        name: 'EDSAC',
        tag: 'Programs stored in memory',
        type: 'Stored-program computer',

        description: 'EDSAC (Electronic Delay Storage Automatic Calculator) ran its first successful program at the University of Cambridge on 6 May 1949. Led by Maurice Wilkes, it used vacuum tubes and mercury delay lines for memory. It provided practical computing services for researchers.',

        components: [
            [
                'Vacuum tubes',
                'Electronic circuits used for logic and switching.'
            ],
            [
                'Mercury delay-line memory',
                'Stored bits as acoustic pulses travelling through mercury-filled tubes.'
            ],
            [
                'Punched paper tape',
                'Provided input and stored programs or subroutines.'
            ],
            [
                'Teleprinter / output',
                'Allowed operators to enter information and receive results.'
            ]
        ],

        challenge: {
            q: 'What was a major feature of EDSAC?',

            options: [
                'It used a stored-program design',
                'It was a smartphone',
                'It used a solid-state SSD'
            ],

            correct: 0,

            why: 'Correct! EDSAC stored instructions in memory, making it practical to run programs.'
        },

        mission: 'Find the memory technology that allowed EDSAC to keep program instructions inside the computer.'
    },

    // 1951 - UNIVAC I

    {
        year: '1951',
        name: 'UNIVAC I',
        tag: 'Computing for organizations',
        type: 'Commercial computer',

        description: 'UNIVAC I was the first commercially produced computer in the United States to attract widespread attention. The first machine was delivered to the U.S. Census Bureau in 1951. Designed by Eckert and Mauchly, it used vacuum tubes, magnetic tape, and could print results.',

        components: [
            [
                'Vacuum tubes',
                'Performed electronic switching and logic.'
            ],
            [
                'Magnetic tape units',
                'Stored large amounts of data and program information magnetically.'
            ],
            [
                'Arithmetic unit',
                'Performed mathematical operations.'
            ],
            [
                'Printer',
                'Produced readable output from processed data.'
            ]
        ],

        challenge: {
            q: 'Which storage technology was a notable feature of UNIVAC I?',

            options: [
                'Magnetic tape',
                'Blu-ray disc',
                'USB flash drive'
            ],

            correct: 0,

            why: 'Right! UNIVAC I used magnetic tape as an important input and storage medium.'
        },

        mission: 'Help the Census Bureau process information: choose the storage technology used by UNIVAC I.'
    },

    // 1953 - IBM 701

    {
        year: '1953',
        name: 'IBM 701',
        tag: 'The Defense Calculator',
        type: 'Scientific and defense computer',

        description: 'Introduced in 1952 and delivered from 1953, the IBM 701 was IBM’s first large-scale electronic computer produced in quantity. Known as the Defense Calculator, it supported scientific and defense work. It used vacuum-tube circuits and electrostatic storage tubes, with magnetic tape also available.',

        components: [
            [
                'Vacuum-tube circuits',
                'Handled electronic logic and processing.'
            ],
            [
                'Electrostatic storage tubes',
                'Provided fast electronic storage for data and instructions.'
            ],
            [
                'Magnetic tape',
                'Provided additional storage for information.'
            ],
            [
                'Input/output equipment',
                'Allowed data to enter the system and results to be delivered.'
            ]
        ],

        challenge: {
            q: 'What type of work was the IBM 701 designed to support?',

            options: [
                'Only drawing and painting',
                'Scientific and defense calculations',
                'Playing modern video games'
            ],

            correct: 1,

            why: 'Correct! The IBM 701 was designed for demanding scientific and defense computing tasks.'
        },

        mission: 'Complete the final stop: identify the main purpose of the IBM 701.'
    }

];


// SAVED PROGRESS

let completed = new Set(
    JSON.parse(
        localStorage.getItem('ctm-completed') || '[]'
    )
);


// HTML ELEMENTS

const grid = document.getElementById('room-grid');

const dialog = document.getElementById('room-dialog');

const dc = document.getElementById('dialog-content');


// DISPLAY HISTORICAL ROOMS

function renderRooms() {

    grid.innerHTML = rooms.map((r, i) => `

        <article class="room-card" data-year="${r.year}">

            <span class="year">
                TIME COORDINATE / ${r.year}
            </span>

            <h3>${r.name}</h3>

            <p>${r.tag}. ${r.type}.</p>

            <button data-room="${i}">
                ${completed.has(i)
                    ? 'REVISIT ROOM ✓'
                    : 'ENTER ROOM →'}
            </button>

        </article>

    `).join('');

    grid.querySelectorAll('button').forEach(b => {

        b.onclick = () => openRoom(+b.dataset.room);

    });

}


// OPEN HISTORICAL ROOM

function openRoom(i) {

    const r = rooms[i];

    dc.innerHTML = `

        <span class="dialog-year">
            TIME COORDINATE / ${r.year}
        </span>

        <h2>${r.name}</h2>

        <p class="complete-tag">
            ${completed.has(i)
                ? '✓ CHALLENGE COMPLETED'
                : 'HISTORICAL EXHIBITION'}
        </p>

        <div class="dialog-layout">

            <div>

                <div class="machine-art">
                    ◈<br>
                    ${r.name}<br>
                    <small>HISTORICAL MACHINE</small>
                </div>

                <p>${r.description}</p>

                <p>
                    <b>Mission:</b> ${r.mission}
                </p>

            </div>

            <div>

                <h3>Hardware explorer</h3>

                <ul class="component-list">

                    ${r.components.map(c => `

                        <li>
                            <b>${c[0]}:</b> ${c[1]}
                        </li>

                    `).join('')}

                </ul>

            </div>

        </div>

        <div class="challenge">

            <p class="eyebrow">
                INTERACTIVE CHALLENGE
            </p>

            <h3>${r.challenge.q}</h3>

            <form id="quiz">

                ${r.challenge.options.map((o, j) => `

                    <label>

                        <input
                            type="radio"
                            name="answer"
                            value="${j}">

                        ${o}

                    </label>

                `).join('')}

                <button class="primary small" type="submit">
                    CHECK ANSWER →
                </button>

                <p class="feedback"
                   id="feedback"
                   aria-live="polite">
                </p>

            </form>

        </div>

    `;

    dialog.showModal();


    // CHECK CHALLENGE ANSWER

    document.getElementById('quiz').onsubmit = e => {

        e.preventDefault();

        const v = document.querySelector(
            'input[name="answer"]:checked'
        );

        const f = document.getElementById('feedback');

        if (!v) {

            f.textContent = 'Choose an answer before checking.';

            return;

        }

        if (+v.value === r.challenge.correct) {

            f.textContent = r.challenge.why + ' Mission complete!';

            completed.add(i);

            localStorage.setItem(
                'ctm-completed',
                JSON.stringify([...completed])
            );

            renderRooms();

            updateProgress();

        } else {

            f.textContent = 'Not quite. Review the hardware information and try again.';

        }

    };

}


// CLOSE ROOM WINDOW

document.getElementById('close-dialog').onclick = () => {

    dialog.close();

};


dialog.addEventListener('click', e => {

    if (e.target === dialog) {

        dialog.close();

    }

});


// UPDATE PROGRESS

function updateProgress() {

    let n = completed.size;

    document.getElementById('progress-label').textContent =
        `${n} / 5 COMPLETED`;

    document.getElementById('progress-bar').style.width =
        (n * 20) + '%';

    const f = document.getElementById('final-content');

    if (n === 5) {

        f.innerHTML = `

            <p class="complete-tag">
                ✓ TIME MACHINE FULLY ACTIVATED
            </p>

            <h3>
                From room-sized machines to more advanced systems
            </h3>

            <p>
                Between 1945 and 1953, computing moved from
                special-purpose electronic calculation toward
                stored-program systems and commercial and
                scientific applications.

                Vacuum tubes dominated early machines,
                while the 1947 transistor pointed toward
                smaller and more efficient electronics.

                Memory and storage also evolved, from
                delay lines and paper tape to magnetic tape
                and electrostatic storage.
            </p>

            <table class="comparison">

                <tr>
                    <th>YEAR</th>
                    <th>MILESTONE</th>
                    <th>KEY CHANGE</th>
                </tr>

                ${rooms.map(r => `

                    <tr>
                        <td>${r.year}</td>
                        <td>${r.name}</td>
                        <td>${r.tag}</td>
                    </tr>

                `).join('')}

            </table>

            <p>
                <b>Final question:</b>

                Which change do you think had the greatest
                impact on the future of computers, and why?
            </p>

        `;

    } else {

        f.textContent = 'Your final report is locked. Visit all five rooms and pass each challenge.';

    }

}


// GUIDED TOUR INFORMATION

const tours = [

    [
        '1945 — ENIAC',

        'In 1945, ENIAC was being completed at the University of Pennsylvania. It used thousands of vacuum tubes to perform electronic calculations. It was enormous, consumed a great deal of electricity, and was configured using switches and cables.'
    ],

    [
        '1947 — THE TRANSISTOR',

        'In 1947, researchers at Bell Labs demonstrated the point-contact transistor. It was not a computer, but this small semiconductor device could switch and amplify electrical signals. It helped make future electronics smaller and more reliable.'
    ],

    [
        '1949 — EDSAC',

        'In 1949, EDSAC ran its first successful program at Cambridge. Its mercury delay-line memory stored information, including instructions. This stored-program approach made it a practical tool for scientific research.'
    ],

    [
        '1951 — UNIVAC I',

        'In 1951, the first UNIVAC I was delivered to the U.S. Census Bureau. It used vacuum tubes and magnetic tape, showing how computers could support large organizations and data processing.'
    ],

    [
        '1953 — IBM 701',

        'By 1953, IBM was delivering its 701 scientific computer. It supported demanding scientific and defense calculations. Across these years, computers became more practical, versatile, and important to institutions.'
    ]

];


// CURRENT TOUR POSITION

let ti = 0;


// DISPLAY GUIDED TOUR

function showTour() {

    document.getElementById('tour-number').textContent =
        `0${ti + 1} / 05`;

    document.getElementById('tour-title').textContent =
        tours[ti][0];

    document.getElementById('tour-text').textContent =
        tours[ti][1];

    document.getElementById('tour-prev').disabled =
        ti === 0;

    document.getElementById('tour-next').textContent =
        ti === 4
            ? 'RESTART TOUR ↻'
            : 'NEXT STOP →';

}


// PREVIOUS TOUR STOP

document.getElementById('tour-prev').onclick = () => {

    ti = Math.max(0, ti - 1);

    showTour();

};


// NEXT TOUR STOP

document.getElementById('tour-next').onclick = () => {

    ti = ti === 4 ? 0 : ti + 1;

    showTour();

};


// INITIALIZE MUSEUM

renderRooms();

updateProgress();

showTour();