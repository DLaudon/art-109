// grid game (walking + grabbing food)

const ROWS = 5;

const board = document.getElementById("board");
const orderBox = document.getElementById("order");
const dodgeTitle = document.getElementById("dodgeTitle");
const dodgeMsg = document.getElementById("dodgeMsg");

// sprites
const boxArt = art(BOX), personArt = art(PERSON), playerArt = art(PLAYER), tableArt = pic("table");

// order box slots
const MOST_NEEDED = Math.max(...STATIONS.map(station => station.pick));

let cols, cells, rows, playerCol, queue, needList, catching, lastCol, stepTime;
let dodgeTimer, dodgeOn = false, dodgeRunning, dodgeDone;

// start
function playDodge(opt, done) {
    show("dodge");
    cols = opt.cols;
    catching = opt.catching || false;
    stepTime = opt.tick;
    queue = catching ? mixFoods(opt.things) : shuffle(opt.things);
    needList = opt.things.filter(thing => thing.needed);
    dodgeDone = done;
    rows = [];
    for (let i = 0; i < ROWS; i++) rows.push([]);
    playerCol = cols === 3 ? 1 : 0;
    lastCol = null;
    dodgeOn = true;
    dodgeRunning = false;
    dodgeTitle.textContent = opt.title;
    dodgeMsg.innerHTML = "<span class='arrows'>&larr; &rarr;</span><br>press to start";

    // build grid
    board.style.gridTemplateColumns = `repeat(${cols}, var(--cell))`;
    board.innerHTML = "";
    cells = [];
    for (let i = 0; i < cols * ROWS; i++) {
        const cell = document.createElement("div");
        cell.className = "cell";
        cell.style.backgroundImage = boxArt;
        board.appendChild(cell);
        cells.push(cell);
    }
    drawOrder();
    drawBoard();
}

// food order (needed foods never back to back)
function mixFoods(things) {
    const need = shuffle(things.filter(thing => thing.needed));
    const other = shuffle(things.filter(thing => !thing.needed));
    const gaps = shuffle([...Array(other.length + 1).keys()]).slice(0, need.length);
    const mixed = [];
    for (let i = 0; i <= other.length; i++) {
        if (gaps.includes(i)) mixed.push(need.pop());
        if (i < other.length) mixed.push(other[i]);
    }
    return mixed.concat(need);
}

// new top row
function spawn() {
    if (queue.length === 0) return [];
    // gap row
    if (rows[0].length > 0 || (!catching && Math.random() < 0.3)) return [];

    const things = [queue.shift()];
    // two in a row
    if (cols === 3 && queue.length > 0 && !things[0].needed && !queue[0].needed && Math.random() < DOUBLE_CHANCE) {
        things.push(queue.shift());
    }
    // pick lanes
    let lanes = shuffle([...Array(cols).keys()]);
    if (cols === 2 && lastCol !== null) lanes = [Math.random() < SWITCH_CHANCE ? 1 - lastCol : lastCol];
    things.forEach((thing, i) => thing.col = lanes[i]);
    lastCol = things[0].col;
    return things;
}

// one step
function tick() {
    const gone = rows.pop();
    for (const thing of gone) {
        // missed food
        if (catching && thing.needed) {
            dodgeMsg.textContent = "Missed " + thing.name + "! -1 energy";
            if (loseEnergy()) return;
        }
    }
    rows.unshift(spawn());
    if (checkBottom()) return;
    drawBoard();
    if (queue.length === 0 && rows.every(row => row.length === 0)) finishDodge();
}

// hit check (true = game over)
function checkBottom() {
    const bottom = rows[ROWS - 1];
    const thing = bottom.find(thing => thing.col === playerCol && !thing.hit);
    if (!thing) return false;
    thing.hit = true;

    // walking
    if (!catching) {
        dodgeMsg.textContent = "Ouch! -1 energy";
        return loseEnergy();
    }

    // grabbing
    bottom.splice(bottom.indexOf(thing), 1);
    if (thing.needed) {
        thing.got = true;
        dodgeMsg.textContent = "Got " + thing.name;
        drawOrder();
        return false;
    }
    dodgeMsg.textContent = "Wrong one! -1 energy";
    return loseEnergy();
}

// draw grid
function drawBoard() {
    cells.forEach((cell, i) => {
        const r = Math.floor(i / cols), c = i % cols;
        const thing = rows[r].find(thing => thing.col === c);
        let html = "";
        if (thing) html += `<div style="background-image:${thing.art}"></div>`;
        if (r === ROWS - 1 && c === playerCol) html += `<div style="background-image:${playerArt}"></div>`;
        cell.innerHTML = html;
    });
}

// draw "You need" box
function drawOrder() {
    let html = "";
    if (catching) {
        html = "<b>You need:</b>";
        for (let i = 0; i < MOST_NEEDED; i++) {
            const thing = needList[i];
            if (!thing) html += `<div class="need"></div>`;
            else html += `<div class="need ${thing.got ? "got" : ""}"><span class="mini" style="background-image:${thing.art}"></span>${thing.name}</div>`;
        }
    }
    orderBox.innerHTML = html;
}

// done
function finishDodge() {
    clearInterval(dodgeTimer);
    dodgeOn = false;
    if (!catching) dodgeMsg.textContent = "Made it";
    else if (needList.every(thing => thing.got)) dodgeMsg.textContent = "Order up!";
    later(dodgeDone, catching ? 800 : WALK_DONE_PAUSE);
}

// move player
function move(dir) {
    if (!dodgeOn) return;
    if (!dodgeRunning) { dodgeRunning = true; dodgeTimer = setInterval(tick, stepTime); }
    playerCol = Math.max(0, Math.min(cols - 1, playerCol + dir));
    if (checkBottom()) return;
    drawBoard();
}

// arrow keys
document.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft") move(-1);
    if (e.key === "ArrowRight") move(1);
});

// tap sides
document.getElementById("dodge").addEventListener("pointerdown", e => {
    move(e.clientX < window.innerWidth / 2 ? -1 : 1);
});
