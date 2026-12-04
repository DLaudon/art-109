// settings

// modes (ticks in ms, lower = faster)
const MODES = {
    tired: { energy: 6, tick3: 250, tick2: 300, tickMain: 340, skillWait: 700 },
    rested: { energy: 10, tick3: 360, tick2: 360, tickMain: 480, skillWait: 1700 }
};

// grid games
const SWITCH_CHANCE = 0.8;     // 2 wide: swap sides
const DOUBLE_CHANCE = 0.35;    // 3 wide: two in a row
const HALL_PEOPLE = 10;
const STATION_OBSTACLES = 8;
const WALK_DONE_PAUSE = 2000;  // "Made it" time

// card swipe (ms)
const SWIPE_MIN = 300;
const SWIPE_MAX = 900;

// skill check
const SKILL_SPIN = 1000;       // ms per turn

// stations (pick = foods per order)
const STATIONS = [
    {
        name: "Flame", type: "main", pick: 4, want: "Burrito bowl",
        items: ["Chicken", "Tofu", "Pork", "Cheese", "Lettuce", "Brown beans", "Black beans",
            "Guacamole", "Jalapeños", "Green sauce", "Red sauce", "Rice", "Tortilla chips"]
    },
    {
        name: "Global Kitchen", type: "main", pick: 2,
        items: ["Rice", "Noodles", "Chicken curry", "Soup", "Bread", "Beef"]
    },
    {
        name: "Flour + Sauce", type: "main", pick: 3,
        items: ["Spaghetti", "Whole grain penne", "Marinara", "Alfredo", "Cheese pizza", "Pepperoni pizza"]
    },
    {
        name: "Yogurt", type: "dessert", pick: 2,
        items: ["Plain yogurt", "Strawberry yogurt", "Chia seeds", "Granola"]
    },
    {
        name: "Fruit", type: "dessert", pick: 2,
        items: ["Pineapple", "Orange melon", "Green melon", "Grapes", "Strawberries"]
    },
    {
        name: "Sweets", type: "dessert", pick: 1,
        items: ["Cake", "Chocolate chip cookie", "Danish pastry"]
    }
];
