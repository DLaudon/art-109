// card swipe

const reader = document.getElementById("reader");
const card = document.getElementById("card");
const track = document.getElementById("track");
const ledRed = document.getElementById("ledRed");
const ledGreen = document.getElementById("ledGreen");
const swipeMsg = document.getElementById("swipeMsg");

// images
reader.style.backgroundImage = pic("reader");
card.style.backgroundImage = pic("card");

let swipeOn = false, swipeDone, dragging = false, grabX, swipeStart;

// start
function playSwipe(done) {
    show("swipe");
    swipeDone = done;
    swipeOn = true;
    dragging = false;
    card.style.left = "0px";
    ledRed.classList.remove("on");
    ledGreen.classList.remove("on");
    swipeMsg.textContent = "Drag the card across";
}

// grab card
card.addEventListener("pointerdown", e => {
    if (!swipeOn) return;
    ledRed.classList.remove("on");
    dragging = true;
    grabX = e.clientX;
    swipeStart = 0;
    card.setPointerCapture(e.pointerId);
});

// drag card
card.addEventListener("pointermove", e => {
    if (!dragging) return;
    const end = track.clientWidth - card.offsetWidth;
    const x = Math.max(0, Math.min(end, e.clientX - grabX));
    card.style.left = x + "px";
    if (x > 0 && !swipeStart) swipeStart = performance.now();   // start timer
    if (x >= end) swipeResult(performance.now() - swipeStart);
});

// let go
function letGo() {
    dragging = false;
    if (swipeOn) card.style.left = "0px";
}
card.addEventListener("pointerup", letGo);
card.addEventListener("pointercancel", letGo);

// result
function swipeResult(ms) {
    dragging = false;
    // red light
    if (ms < SWIPE_MIN || ms > SWIPE_MAX) {
        ledRed.classList.add("on");
        swipeMsg.textContent = (ms < SWIPE_MIN ? "Too fast" : "Too slow") + ". Swipe again";
        return;
    }
    // green light
    swipeOn = false;
    ledGreen.classList.add("on");
    swipeMsg.textContent = "Accepted";
    later(swipeDone, 900);
}
