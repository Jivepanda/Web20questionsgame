// data.js: made by the Export sheet in jive-brain.xlsx. Don't edit by hand.
const QUESTIONS = [
    { key: "alive", question: "Is it alive (or was it ever alive)?", group: "Big picture" },
    { key: "animal", question: "Is it an animal?", group: "Big picture" },
    { key: "plant", question: "Is it a plant?", group: "Big picture" },
    { key: "food", question: "Can you eat or drink it?", group: "Big picture" },
    { key: "drink", question: "Is it a drink?", group: "Big picture" },
    { key: "place", question: "Is it a place?", group: "Big picture" },
    { key: "natural", question: "Is it part of nature (not made by people)?", group: "Big picture" },
    { key: "mammal", question: "Is it a mammal?", group: "Animals" },
    { key: "bird", question: "Is it a bird?", group: "Animals" },
    { key: "fish", question: "Is it a fish?", group: "Animals" },
    { key: "reptile", question: "Is it a reptile?", group: "Animals" },
    { key: "insect", question: "Is it an insect or a bug?", group: "Animals" },
    { key: "pet", question: "Do people often keep it as a pet?", group: "Animals" },
    { key: "farm", question: "Would you find it on a farm?", group: "Animals" },
    { key: "aussie", question: "Is it from Australia?", group: "Animals" },
    { key: "africa", question: "Does it live in the wild in Africa?", group: "Animals" },
    { key: "water", question: "Is it found in or around water?", group: "Animals" },
    { key: "fly", question: "Can it fly?", group: "Animals" },
    { key: "hops", question: "Does it hop?", group: "Animals" },
    { key: "climbs", question: "Can it climb trees?", group: "Animals" },
    { key: "legs4", question: "Does it walk on four legs?", group: "Animals" },
    { key: "fur", question: "Does it have fur or wool?", group: "Animals" },
    { key: "eggs", question: "Does it lay eggs?", group: "Animals" },
    { key: "meat", question: "Does it eat meat or bugs?", group: "Animals" },
    { key: "dangerous", question: "Could it hurt you?", group: "Animals" },
    { key: "walk", question: "Do people take it for walks?", group: "Animals" },
    { key: "stripes", question: "Does it have stripes or spots?", group: "Animals" },
    { key: "fruit", question: "Is it a fruit or vegetable?", group: "Food" },
    { key: "sweet", question: "Does it taste sweet?", group: "Food" },
    { key: "crunchy", question: "Is it crunchy?", group: "Food" },
    { key: "cooked", question: "Is it cooked or served hot?", group: "Food" },
    { key: "breakfast", question: "Do people have it at breakfast?", group: "Food" },
    { key: "dairy", question: "Is it made from milk?", group: "Food" },
    { key: "meaty", question: "Does it usually have meat in it?", group: "Food" },
    { key: "peel", question: "Do you peel it before eating?", group: "Food" },
    { key: "slices", question: "Is it usually cut into slices?", group: "Food" },
    { key: "party", question: "Do people have it at parties?", group: "Food" },
    { key: "electric", question: "Does it use electricity or batteries?", group: "Things" },
    { key: "screen", question: "Does it have a screen?", group: "Things" },
    { key: "wheels", question: "Does it have wheels?", group: "Things" },
    { key: "metal", question: "Is it made mostly of metal?", group: "Things" },
    { key: "wood", question: "Is it made of wood or paper?", group: "Things" },
    { key: "wear", question: "Do you wear it?", group: "Things" },
    { key: "head", question: "Does it go on your head?", group: "Things" },
    { key: "feet", question: "Does it go on your feet?", group: "Things" },
    { key: "sport", question: "Is it used in sport or play?", group: "Things" },
    { key: "noise", question: "Does it make music or a noise?", group: "Things" },
    { key: "kitchen", question: "Would you find it in a kitchen?", group: "Things" },
    { key: "bathroom", question: "Would you find it in a bathroom?", group: "Things" },
    { key: "home", question: "Would you find it in most homes?", group: "Things" },
    { key: "school", question: "Would you find it at a school?", group: "Things" },
    { key: "opens", question: "Can it open and close?", group: "Things" },
    { key: "expensive", question: "Does it usually cost more than $500?", group: "Things" },
    { key: "transport", question: "Can you ride or travel in it?", group: "Things" },
    { key: "crowd", question: "Can lots of people ride in it at once?", group: "Things" },
    { key: "furniture", question: "Is it furniture?", group: "Things" },
    { key: "sharp", question: "Is it sharp or pointy?", group: "Things" },
    { key: "small", question: "Could it fit in your hand?", group: "Looks" },
    { key: "bigger", question: "Is it bigger than a person?", group: "Looks" },
    { key: "huge", question: "Is it bigger than a car?", group: "Looks" },
    { key: "round", question: "Is it round?", group: "Looks" },
    { key: "green", question: "Is it mostly green?", group: "Looks" },
    { key: "warm", question: "Is it red, orange or yellow?", group: "Looks" },
    { key: "blue", question: "Is it mostly blue?", group: "Looks" },
    { key: "blackwhite", question: "Is it black and white?", group: "Looks" },
    { key: "night", question: "Is it mostly seen or used at night?", group: "Looks" },
    { key: "outdoors", question: "Is it usually outdoors?", group: "Looks" },
    { key: "cold", question: "Is it cold?", group: "Looks" },
































];

// each thing: [name, answers in question order]  Y = yes, N = no, ? = not sure
const THINGS_TABLE = [
    ["Dog", "Y,Y,N,N,N,N,N,Y,N,N,N,N,Y,Y,N,N,N,N,N,N,Y,Y,N,Y,?,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Cat", "Y,Y,N,N,N,N,N,Y,N,N,N,N,Y,?,N,N,N,N,N,Y,Y,Y,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,?,N,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,?,N,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Horse", "Y,Y,N,N,N,N,N,Y,N,N,N,N,N,Y,N,N,N,N,N,N,Y,Y,N,N,N,?,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,Y,N,N,N,N,N,Y,Y,N,N,N,N,Y,N,N,N,N,N,N,N,Y,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Cow", "Y,Y,N,Y,N,N,N,Y,N,N,N,N,N,Y,N,N,N,N,N,N,Y,Y,N,N,N,N,?,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,N,N,N,N,N,N,N,N,N,N,Y,N,N,N,N,N,?,N,Y,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Sheep", "Y,Y,N,Y,N,N,N,Y,N,N,N,N,N,Y,N,N,N,N,N,N,Y,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Pig", "Y,Y,N,Y,N,N,N,Y,N,N,N,N,N,Y,N,N,N,N,N,N,Y,N,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,?,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Chicken", "Y,Y,N,Y,N,N,N,N,Y,N,N,N,N,Y,N,N,N,N,N,N,N,N,Y,?,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Duck", "Y,Y,N,?,N,N,N,N,Y,N,N,N,N,Y,N,N,Y,Y,N,N,N,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Rabbit", "Y,Y,N,N,N,N,N,Y,N,N,N,N,Y,?,N,N,N,N,Y,N,Y,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,?,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,?,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Mouse", "Y,Y,N,N,N,N,N,Y,N,N,N,N,?,N,N,N,N,N,N,N,Y,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,?,N,N,N,N,N,N,N,Y,N,N,N,N,N,N,N,Y,N,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Kangaroo", "Y,Y,N,N,N,N,N,Y,N,N,N,N,N,N,Y,N,N,N,Y,N,N,Y,N,N,?,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,?,N,N,N,N,N,N,N,Y,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Koala", "Y,Y,N,N,N,N,N,Y,N,N,N,N,N,N,Y,N,N,N,N,Y,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,?,Y,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Wombat", "Y,Y,N,N,N,N,N,Y,N,N,N,N,N,N,Y,N,N,N,N,N,Y,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,Y,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Platypus", "Y,Y,N,N,N,N,N,Y,N,N,N,N,N,N,Y,N,Y,N,N,N,Y,Y,Y,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,?,N,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Emu", "Y,Y,N,N,N,N,N,N,Y,N,N,N,N,N,Y,N,N,N,N,N,N,N,Y,?,?,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,?,N,N,N,N,N,N,N,Y,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Kookaburra", "Y,Y,N,N,N,N,N,N,Y,N,N,N,N,N,Y,N,N,Y,N,N,N,N,Y,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Crocodile", "Y,Y,N,N,N,N,N,N,N,N,Y,N,N,N,Y,Y,Y,N,N,N,Y,N,Y,Y,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,?,N,?,N,N,N,N,Y,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Snake", "Y,Y,N,N,N,N,N,N,N,N,Y,N,N,N,?,N,N,N,N,N,N,N,Y,Y,Y,N,?,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Lizard", "Y,Y,N,N,N,N,N,N,N,N,Y,N,N,N,?,N,N,N,N,?,Y,N,Y,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,?,N,N,N,?,N,N,N,N,Y,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Frog", "Y,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,Y,N,N,N,Y,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,N,N,N,N,N,N,N,N,N,Y,N,N,N,Y,N,N,N,?,Y,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Elephant", "Y,Y,N,N,N,N,N,Y,N,N,N,N,N,N,N,Y,N,N,N,N,Y,N,N,N,?,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,N,N,N,N,N,N,N,N,N,N,Y,Y,N,N,N,N,N,N,Y,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Lion", "Y,Y,N,N,N,N,N,Y,N,N,N,N,N,N,N,Y,N,N,N,N,Y,Y,N,Y,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,N,N,N,N,N,N,N,N,N,N,?,N,N,N,Y,N,N,N,Y,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Tiger", "Y,Y,N,N,N,N,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,Y,Y,N,Y,Y,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,?,N,N,N,Y,N,N,N,Y,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Giraffe", "Y,Y,N,N,N,N,N,Y,N,N,N,N,N,N,N,Y,N,N,N,N,Y,N,N,N,N,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,?,N,N,Y,N,N,N,Y,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Zebra", "Y,Y,N,N,N,N,N,Y,N,N,N,N,N,N,N,Y,N,N,N,N,Y,Y,N,N,N,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,?,N,N,N,N,N,Y,N,Y,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Monkey", "Y,Y,N,N,N,N,N,Y,N,N,N,N,N,N,N,?,N,N,N,Y,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Bear", "Y,Y,N,N,N,N,N,Y,N,N,N,N,N,N,N,N,N,N,N,Y,Y,Y,N,Y,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,N,N,N,N,N,N,Y,?,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Panda", "Y,Y,N,N,N,N,N,Y,N,N,N,N,N,N,N,N,N,N,N,Y,Y,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,?,N,N,N,N,N,Y,N,Y,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Penguin", "Y,Y,N,N,N,N,N,N,Y,N,N,N,N,N,?,N,Y,N,N,N,N,N,Y,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,Y,Y,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Dolphin", "Y,Y,N,N,N,N,N,Y,N,N,N,N,N,N,N,N,Y,N,N,N,N,N,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,N,N,N,N,N,N,N,N,N,N,Y,N,N,N,N,?,N,N,Y,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Whale", "Y,Y,N,N,N,N,N,Y,N,N,N,N,N,N,N,N,Y,N,N,N,N,N,N,?,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,?,N,N,N,N,N,N,N,N,N,N,N,Y,Y,N,N,N,?,N,N,Y,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Shark", "Y,Y,N,N,N,N,N,N,N,Y,N,N,N,N,?,N,Y,N,N,N,N,N,N,Y,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,?,N,N,N,N,N,N,Y,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Goldfish", "Y,Y,N,N,N,N,N,N,N,Y,N,N,Y,N,N,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,N,N,N,N,N,N,Y,N,N,N,N,Y,N,N,N,N,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Octopus", "Y,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,N,N,N,N,N,Y,?,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,?,N,N,N,N,N,N,N,N,Y,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Eagle", "Y,Y,N,N,N,N,N,N,Y,N,N,N,N,N,?,N,N,Y,N,N,N,N,Y,Y,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Owl", "Y,Y,N,N,N,N,N,N,Y,N,N,N,N,N,?,N,N,Y,N,N,N,N,Y,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,Y,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Parrot", "Y,Y,N,N,N,N,N,N,Y,N,N,N,Y,N,?,N,N,Y,N,?,N,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,Y,N,N,N,N,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Butterfly", "Y,Y,N,N,N,N,N,N,N,N,N,Y,N,N,N,N,N,Y,N,N,N,N,N,N,N,N,?,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,N,N,N,?,N,N,N,Y,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Bee", "Y,Y,N,N,N,N,N,N,N,N,N,Y,N,N,N,N,N,Y,N,N,N,N,N,N,Y,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,N,N,N,N,N,N,N,N,N,Y,N,N,N,N,Y,N,N,N,Y,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Spider", "Y,Y,N,N,N,N,N,N,N,N,N,Y,N,N,N,N,N,N,N,Y,N,N,N,Y,?,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,N,N,N,N,N,N,Y,N,N,N,N,N,N,N,?,N,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Apple", "Y,N,Y,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,Y,Y,N,?,N,N,N,?,N,N,N,N,N,N,N,N,N,N,N,Y,N,Y,N,N,N,N,N,N,N,Y,N,N,Y,?,Y,N,N,N,N,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Banana", "Y,N,Y,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,Y,N,N,Y,N,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,Y,N,N,N,N,N,N,N,?,N,N,N,N,Y,N,N,N,N,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Orange", "Y,N,Y,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,Y,N,N,?,N,N,Y,?,N,N,N,N,N,N,N,N,N,N,N,Y,N,Y,N,N,N,N,N,N,N,Y,N,N,Y,N,Y,N,N,N,N,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Strawberry", "Y,N,Y,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,Y,N,N,?,N,N,N,N,?,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,N,N,N,Y,N,N,N,N,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Watermelon", "Y,N,Y,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,Y,N,N,N,N,N,N,Y,?,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,Y,N,N,N,N,?,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Carrot", "Y,N,Y,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,Y,?,N,N,N,?,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,N,N,N,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Broccoli", "Y,N,Y,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,Y,N,N,N,N,N,N,N,N,N,N,N,Y,N,N,N,N,N,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Potato", "Y,N,Y,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,N,Y,N,N,N,?,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,Y,N,N,N,N,N,N,N,N,N,N,?,N,N,N,N,N,N,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Tomato", "Y,N,Y,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,N,?,N,N,N,N,?,N,N,N,N,N,N,N,N,N,N,N,Y,N,Y,N,N,N,N,N,N,N,Y,N,N,Y,N,Y,N,N,N,N,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Pizza", "N,N,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,N,?,N,Y,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,?,N,N,N,N,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Hamburger", "N,N,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,N,Y,N,N,?,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,N,N,N,N,N,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Sandwich", "N,N,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,?,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,Y,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Bread", "N,N,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,Y,N,N,N,Y,N,N,N,N,N,N,N,N,N,N,N,Y,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Cheese", "N,N,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,N,Y,N,N,N,N,N,N,N,N,N,N,N,Y,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,N,N,N,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Egg", "N,N,N,Y,N,N,N,N,N,N,N,N,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,Y,N,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,Y,N,N,N,N,N,N,N,Y,N,N,N,N,N,N,N,N,N,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Ice cream", "N,N,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,N,N,Y,N,N,N,Y,N,N,N,N,N,N,N,N,N,N,Y,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Chocolate", "N,N,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,N,N,?,N,N,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,N,N,N,N,N,N,?,N,N,N,N,N,N,N,N,N,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Cake", "N,N,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,Y,N,?,N,N,Y,Y,N,N,N,N,N,N,N,N,N,N,Y,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Pancakes", "N,N,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,Y,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,Y,N,N,N,N,N,N,N,N,N,N,Y,N,N,N,N,N,N,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Vegemite", "N,N,N,Y,N,N,N,N,N,N,N,N,N,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Milk", "N,N,N,Y,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Coffee", "N,N,N,Y,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Tree", "Y,N,Y,N,N,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,Y,N,Y,N,N,N,N,Y,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Rose", "Y,N,Y,N,N,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,?,N,N,N,N,N,Y,N,N,N,Y,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Cactus", "Y,N,Y,N,N,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,N,N,N,Y,N,N,N,N,Y,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Mushroom", "Y,N,?,?,N,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,?,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,N,N,N,N,N,N,?,Y,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Sun", "N,N,N,N,N,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,Y,Y,N,Y,N,N,N,Y,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Moon", "N,N,N,N,N,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,Y,Y,N,N,N,N,Y,Y,?,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Rainbow", "N,N,N,N,N,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,Y,N,Y,Y,Y,N,N,Y,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Cloud", "N,N,N,N,N,N,Y,N,N,N,N,N,N,N,N,N,?,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,Y,N,N,N,N,N,N,Y,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Ocean", "N,N,N,N,N,Y,Y,N,N,N,N,N,N,N,N,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,Y,N,N,N,Y,N,N,Y,?,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Beach", "N,N,N,N,N,Y,Y,N,N,N,N,N,N,N,N,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,?,N,N,N,N,N,N,N,N,N,N,N,N,Y,Y,N,N,?,N,N,N,Y,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Mountain", "N,N,N,N,N,Y,Y,N,N,N,N,N,N,N,?,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,Y,N,N,N,N,N,N,Y,Y,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Uluru", "N,N,N,N,N,Y,Y,N,N,N,N,N,N,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,Y,N,N,Y,N,N,N,Y,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Sydney Opera House", "N,N,N,N,N,Y,N,N,N,N,N,N,N,N,Y,N,?,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,N,N,N,N,N,N,N,N,N,N,Y,Y,N,N,N,N,N,N,N,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["School", "N,N,N,N,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,N,N,Y,N,N,N,N,N,N,N,Y,Y,N,N,N,N,N,N,?,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Zoo", "N,N,N,N,N,Y,N,N,N,N,N,N,N,N,?,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,N,N,N,N,N,N,N,N,N,N,Y,Y,N,N,N,N,N,N,Y,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Phone", "N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,Y,N,N,N,N,N,N,N,Y,N,N,Y,?,N,Y,N,N,N,N,Y,N,N,N,N,N,N,N,N,N,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Laptop", "N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,Y,N,N,N,N,N,N,N,N,N,N,Y,Y,Y,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Television", "N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,Y,N,N,N,N,N,N,N,Y,N,N,Y,N,N,Y,N,N,N,N,N,?,N,N,N,N,N,N,N,N,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Car", "N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,?,N,Y,Y,N,N,N,N,N,Y,N,N,N,N,N,Y,Y,N,N,N,N,Y,?,N,N,N,N,N,N,Y,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Bicycle", "N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,Y,N,N,N,N,Y,N,N,N,N,N,N,?,Y,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Bus", "N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,Y,N,N,N,N,N,Y,N,N,N,Y,N,Y,Y,Y,N,N,N,Y,Y,N,N,N,N,N,N,Y,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Aeroplane", "N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,Y,N,N,N,N,N,Y,N,N,N,N,N,Y,Y,Y,N,N,N,Y,Y,N,N,N,N,N,N,Y,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Boat", "N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,?,N,N,N,N,N,N,N,N,N,N,N,Y,Y,?,N,N,N,Y,?,N,N,N,N,N,N,Y,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Fridge", "N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,N,Y,N,N,N,N,N,N,Y,N,Y,N,Y,Y,N,N,?,N,N,Y,N,N,N,N,N,N,N,N,Y,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Toaster", "N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,N,N,N,N,Y,N,N,Y,N,N,N,N,N,N,Y,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Kettle", "N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,?,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,N,N,N,N,Y,N,N,?,N,N,N,N,N,Y,Y,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Book", "N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,N,N,N,N,N,N,Y,Y,Y,N,N,N,N,N,?,N,N,N,N,N,N,N,N,N,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Pencil", "N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,N,N,N,N,N,N,Y,Y,N,N,N,N,N,Y,Y,N,N,N,N,N,N,N,N,N,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Chair", "N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,?,Y,N,N,N,N,N,N,N,Y,Y,N,N,N,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Bed", "N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,?,N,N,N,N,N,N,N,Y,N,N,N,N,N,Y,N,N,Y,N,N,N,N,N,N,Y,N,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Guitar", "N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,N,N,N,Y,N,N,?,?,N,?,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Football", "N,N,N,N,N,N,N,N,N,N,N,N,N,N,?,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,?,N,N,N,N,N,Y,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Umbrella", "N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,?,N,N,N,N,N,N,N,N,N,N,Y,N,N,N,N,?,N,N,N,N,N,N,N,N,N,Y,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Shoe", "N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,Y,?,N,N,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,?,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Hat", "N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,Y,N,N,N,N,N,Y,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Clock", "N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,?,N,N,N,N,N,N,N,N,Y,N,N,Y,Y,N,N,N,N,N,N,N,N,N,Y,N,N,N,N,N,N,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Key", "N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,N,N,N,N,N,N,N,N,Y,N,N,N,N,N,N,?,Y,N,N,N,N,N,N,N,N,N,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],
    ["Toothbrush", "N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,N,Y,Y,N,N,N,N,N,N,N,Y,N,N,N,N,N,N,N,N,N,N,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"],








































































































































































































];