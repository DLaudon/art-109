// dining hall (A-Frame)

const hall = document.getElementById("hall");
const scene = document.querySelector("a-scene");
const want = document.getElementById("want");
const menu = document.getElementById("menu");
const pics = document.getElementById("pics");
const lookHint = document.getElementById("lookHint");

const STATION_DISTANCE = 5;
const STATION_SIZE = 3;

let hallOn = false, hallDone, dragAmount = 0, menuTime = 0, lastX, lastY;

// add stations in a circle
STATIONS.forEach((station, i) => {
    const img = new Image();
    img.id = "stationPic" + i;
    img.onload = () => {
        const angle = i * 360 / STATIONS.length;
        const rad = angle * Math.PI / 180;
        const x = STATION_DISTANCE * Math.sin(rad), z = -STATION_DISTANCE * Math.cos(rad);

        const el = document.createElement("a-image");
        el.setAttribute("src", "#stationPic" + i);
        el.setAttribute("position", `${x} 2 ${z}`);
        el.setAttribute("rotation", `0 ${-angle} 0`);
        el.setAttribute("width", STATION_SIZE);
        el.setAttribute("height", STATION_SIZE);
        el.classList.add("station");

        // hover + click
        el.addEventListener("mouseenter", () => el.setAttribute("scale", "1.1 1.1 1.1"));
        el.addEventListener("mouseleave", () => el.setAttribute("scale", "1 1 1"));
        el.addEventListener("click", () => pickStation(station));
        scene.appendChild(el);
    };
    img.src = IMAGES[station.name + " station"];
    pics.appendChild(img);
});

// start
function playHall(done) {
    show("hall");
    scene.resize();
    hallDone = done;
    hallOn = true;
    menu.classList.remove("on");
    lookHint.classList.add("on");
    want.innerHTML = "<div class='find'>Find It</div><div class='findLine'></div>You want: <b>" + order.name + "</b><br><small>click/tap a station</small>";
}

// pick station
function pickStation(station) {
    if (!hallOn || dragAmount > 10) return;   // ignore drags

    // right
    if (station === order.station) {
        hallOn = false;
        want.innerHTML = "<b>" + station.name + "</b> has it!";
        later(hallDone, 900);
        return;
    }

    // wrong: show menu
    if (loseEnergy()) return;
    menu.innerHTML = "<h2>" + station.name + "</h2>" + station.items.join("<br>") +
        "<p><b>Wrong station. -1 energy</b></p><small>click/tap to go back</small>";
    menu.classList.add("on");
    menuTime = performance.now();
}

// close hint
lookHint.addEventListener("click", () => lookHint.classList.remove("on"));

// close menu
menu.addEventListener("click", () => {
    if (performance.now() - menuTime > 400) menu.classList.remove("on");
});

// track dragging
hall.addEventListener("pointerdown", e => {
    dragAmount = 0;
    lastX = e.clientX;
    lastY = e.clientY;
});
hall.addEventListener("pointermove", e => {
    dragAmount += Math.abs(e.clientX - lastX) + Math.abs(e.clientY - lastY);
    lastX = e.clientX;
    lastY = e.clientY;
});
