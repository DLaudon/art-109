// game flow

const energyBar = document.getElementById("energy");

let mode, energy, order;
const timers = [];

// show screen
function show(id) {
    document.querySelectorAll(".screen").forEach(screen => screen.classList.toggle("on", screen.id === id));
}

// cancellable timeout
function later(fn, ms) {
    timers.push(setTimeout(fn, ms));
}

// shuffle
function shuffle(list) {
    const copy = [...list];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

// energy bar
function drawEnergy() {
    let html = "<span>ENERGY</span>";
    for (let i = 0; i < mode.energy; i++) html += `<div class="seg ${i < energy ? "full" : ""}"></div>`;
    energyBar.innerHTML = html;
}

// lose energy (true = game over)
function loseEnergy() {
    energy--;
    drawEnergy();
    energyBar.classList.add("flash");
    setTimeout(() => energyBar.classList.remove("flash"), 200);
    if (energy > 0) return false;
    stopEverything();
    endScreen("Out of energy", "You fell asleep before you got to eat.", "Try again");
    return true;
}

// stop all
function stopEverything() {
    timers.forEach(clearTimeout);
    timers.length = 0;
    clearInterval(dodgeTimer);
    cancelAnimationFrame(skillFrame);
    dodgeOn = swipeOn = skillOn = hallOn = false;
}

// start
function startGame(name) {
    mode = MODES[name];
    energy = mode.energy;
    drawEnergy();
    walkToHall();
}

// walk to hall
function walkToHall() {
    const people = [];
    for (let i = 0; i < HALL_PEOPLE; i++) people.push({ art: personArt });
    playDodge({ title: "Walk to the dining hall", cols: 3, tick: mode.tick3, things: people }, cardSwipe);
}

// swipe, then skill check
function cardSwipe() {
    playSwipe(() => playSkill(() => lookForFood("main")));
}

// find station
function lookForFood(type) {
    order = makeOrder(type);
    playHall(() => walkToStation(type));
}

// random order
function makeOrder(type) {
    const choices = STATIONS.filter(station => station.type === type);
    const station = choices[Math.floor(Math.random() * choices.length)];
    const items = shuffle(station.items).slice(0, station.pick);
    return { station: station, items: items, name: station.want || items.join(" + ") };
}

// walk to station
function walkToStation(type) {
    const things = [];
    for (let i = 0; i < STATION_OBSTACLES; i++) things.push({ art: Math.random() < 0.5 ? personArt : tableArt });
    playDodge({ title: "Walk to " + order.station.name, cols: 2, tick: mode.tick2, things: things }, () => grabFood(type));
}

// grab food
function grabFood(type) {
    const things = order.station.items.map(name => ({
        name: name,
        art: pic(name),
        needed: order.items.includes(name)
    }));
    const cols = type === "main" ? 3 : 2;
    const speed = type === "main" ? mode.tickMain : mode.tick2;
    playDodge({ title: "Order at " + order.station.name, cols: cols, tick: speed, things: things, catching: true },
        () => playSkill(() => type === "main" ? lookForFood("dessert") : sitDown()));
}

// win
function sitDown() {
    endScreen("You sat down to eat", "Energy left: " + energy + " / " + mode.energy, "Play again");
}

// end screen
function endScreen(title, text, button) {
    document.getElementById("endTitle").textContent = title;
    document.getElementById("endText").textContent = text;
    document.getElementById("again").textContent = button;
    show("end");
}

// mode buttons
document.querySelectorAll("#start .mode").forEach(button => {
    button.addEventListener("click", () => startGame(button.dataset.mode));
});

// play again
document.getElementById("again").addEventListener("click", () => {
    energyBar.innerHTML = "";
    show("start");
});
