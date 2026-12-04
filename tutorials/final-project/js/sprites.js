// images
const IMAGES = {
    // grid
    "table": "images/table.png",

    // runner
    "runner frames": "images/runner-frames.png",

    // dial
    "dial top right": "images/dial-top-right.png",
    "dial bottom right": "images/dial-bottom-right.png",
    "dial bottom left": "images/dial-bottom-left.png",
    "dial top left": "images/dial-top-left.png",
    "needle": "images/needle.png",
    "arrow": "images/arrow.png",

    // card swipe
    "card": "images/card.png",
    "reader": "images/reader.png",

    // stations
    "Flame station": "images/station-flame.png",
    "Global Kitchen station": "images/station-global-kitchen.png",
    "Flour + Sauce station": "images/station-flour-sauce.png",
    "Yogurt station": "images/station-yogurt.png",
    "Fruit station": "images/station-fruit.png",
    "Sweets station": "images/station-sweets.png",

    // Flame food
    "Chicken": "images/chicken.png",
    "Tofu": "images/tofu.png",
    "Pork": "images/pork.png",
    "Cheese": "images/cheese.png",
    "Lettuce": "images/lettuce.png",
    "Brown beans": "images/brown-beans.png",
    "Black beans": "images/black-beans.png",
    "Guacamole": "images/guacamole.png",
    "Jalapeños": "images/jalapenos.png",
    "Green sauce": "images/green-sauce.png",
    "Red sauce": "images/red-sauce.png",
    "Rice": "images/rice.png",
    "Tortilla chips": "images/tortilla-chips.png",

    // Global Kitchen food
    "Noodles": "images/spaghetti.png",
    "Chicken curry": "images/chicken-curry.png",
    "Soup": "images/soup.png",
    "Bread": "images/bread.png",
    "Beef": "images/beef.png",

    // Flour + Sauce food
    "Spaghetti": "images/spaghetti.png",
    "Whole grain penne": "images/whole-grain-penne.png",
    "Marinara": "images/red-sauce.png",
    "Alfredo": "images/plain-yogurt.png",
    "Cheese pizza": "images/cheese-pizza.png",
    "Pepperoni pizza": "images/pepperoni-pizza.png",

    // Yogurt food
    "Plain yogurt": "images/plain-yogurt.png",
    "Strawberry yogurt": "images/strawberry-yogurt.png",
    "Chia seeds": "images/chia-seeds.png",
    "Granola": "images/granola.png",

    // Fruit food
    "Pineapple": "images/pineapple.png",
    "Orange melon": "images/orange-melon.png",
    "Green melon": "images/green-melon.png",
    "Grapes": "images/grapes.png",
    "Strawberries": "images/strawberries.png",

    // Sweets food
    "Cake": "images/cake.png",
    "Chocolate chip cookie": "images/chocolate-chip-cookie.png",
    "Danish pastry": "images/danish-pastry.png",
};

// preload
const preloaded = Object.values(IMAGES).map(path => {
    const img = new Image();
    img.src = path;
    return img;
});

// image as background
function pic(name) {
    return `url('${IMAGES[name]}')`;
}

// pixel art (# = black, . = empty)

// grid tile
const BOX = [
    "..############..",
    ".#............#.",
    "#..............#",
    "#..............#",
    "#..............#",
    "#..............#",
    "#..............#",
    "#..............#",
    "#..............#",
    "#..............#",
    "#..............#",
    "#..............#",
    "#..............#",
    "#..............#",
    ".#............#.",
    "..############.."];

// people
const PERSON = [
    "................",
    "........#.......",
    ".......#.#......",
    "......#...#.....",
    ".......#.#......",
    "........#.......",
    "....####.####...",
    "....#.#...#.#...",
    "....#.#...#.#...",
    "....#.#...#.#...",
    "....#.#...#.#...",
    "......#####.....",
    "......#...#.....",
    "......#...#.....",
    "......#...#.....",
    "....###.###....."];

// you
const PLAYER = [
    "................",
    "........#.......",
    ".......###......",
    "......#####.....",
    ".......###......",
    "........#.......",
    "....#########...",
    "....#.#####.#...",
    "....#.#####.#...",
    "....#.#####.#...",
    "....#.#####.#...",
    "......#####.....",
    "......#...#.....",
    "......#...#.....",
    "......#...#.....",
    "....###.###....."];

// pixel art as background
function art(map) {
    let rects = "";
    map.forEach((row, y) => [...row].forEach((ch, x) => {
        if (ch === "#") rects += `<rect x="${x}" y="${y}" width="1" height="1"/>`;
    }));
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${map[0].length} ${map.length}" shape-rendering="crispEdges">${rects}</svg>`;
    return `url('data:image/svg+xml,${encodeURIComponent(svg)}')`;
}
