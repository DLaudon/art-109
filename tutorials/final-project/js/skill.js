// skill check

const dialPic = document.getElementById("dialPic");
const needlePic = document.getElementById("needlePic");
const arrow = document.getElementById("arrow");
const skillMsg = document.getElementById("skillMsg");
const runner = document.getElementById("runner");

// images
needlePic.style.backgroundImage = pic("needle");
arrow.style.backgroundImage = pic("arrow");
runner.style.backgroundImage = pic("runner frames");

// dials (zone in degrees, 0 = top, clockwise)
const DIALS = [
    { name: "dial top right", from: 25, to: 65 },
    { name: "dial bottom right", from: 115, to: 155 },
    { name: "dial bottom left", from: 205, to: 245 },
    { name: "dial top left", from: 295, to: 335 }
];
const NEEDLE_POINTS_AT = 225;   // needle drawing angle

// arrow (% of dial)
const ARROW_WIDTH = 65;
const ARROW_GAP = 9;
const ARROW_TIP = 0.81;         // tip spot in drawing
arrow.style.width = ARROW_WIDTH + "%";

let skillOn = false, skillDone, skillStart, skillFrame;
let needleFrom, zoneStart, zoneSize;

// aim arrow
function pointArrow(zoneMiddle) {
    const rad = zoneMiddle * Math.PI / 180;
    const x = 50 + 48 * Math.sin(rad);
    const y = 50 - 48 * Math.cos(rad);
    const onRight = Math.sin(rad) >= 0;
    const tip = onRight ? x + ARROW_GAP : x - ARROW_GAP;
    arrow.style.top = y + "%";
    if (onRight) {
        // flipped
        arrow.style.left = (tip - ARROW_WIDTH * (1 - ARROW_TIP)) + "%";
        arrow.style.transform = "translateY(-50%) scaleX(-1)";
    } else {
        arrow.style.left = (tip - ARROW_WIDTH * ARROW_TIP) + "%";
        arrow.style.transform = "translateY(-50%)";
    }
}

// start
function playSkill(done) {
    show("skill");
    skillDone = done;
    skillMsg.textContent = "";
    runner.classList.remove("run");

    // head start
    zoneStart = 120 + Math.random() * 180;

    // random dial
    const dial = DIALS[Math.floor(Math.random() * DIALS.length)];
    dialPic.style.backgroundImage = pic(dial.name);
    zoneSize = dial.to - dial.from;
    needleFrom = dial.from - zoneStart;
    pointArrow((dial.from + dial.to) / 2);
    turnNeedle(0);

    // wait, then spin
    later(() => {
        skillOn = true;
        skillStart = performance.now();
        spin();
    }, mode.skillWait);
}

// degrees turned
function needleAngle() {
    return (performance.now() - skillStart) / SKILL_SPIN * 360;
}

// turn needle
function turnNeedle(turned) {
    needlePic.style.transform = `rotate(${needleFrom + turned - NEEDLE_POINTS_AT}deg)`;
}

// spin loop
function spin() {
    const turned = needleAngle();
    turnNeedle(Math.min(turned, 360));
    if (turned >= 360) { skillResult(false); return; }   // full turn
    skillFrame = requestAnimationFrame(spin);
}

// result
function skillResult(hit) {
    skillOn = false;
    cancelAnimationFrame(skillFrame);
    skillMsg.textContent = hit ? "Dodged!" : "Missed! -1 energy";
    if (!hit && loseEnergy()) return;
    runner.classList.add("run");
    later(skillDone, 1000);
}

// click/tap
document.getElementById("skill").addEventListener("pointerdown", () => {
    if (!skillOn) return;
    const turned = needleAngle();
    turnNeedle(turned);
    skillResult(turned >= zoneStart && turned <= zoneStart + zoneSize);
});
