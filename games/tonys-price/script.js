// Trial 1: Construct the inventory

const artifacts = [
    {
        name: "void bag",
        price: 78,
        rarity: "Epic",
        element: "Dark",
        magicalAbility: "Stores an unlimited amount of items. User cannot be hurt by what is inside."
    },
    {
        name: "Masterpeace, the first draft",
        price: 999,
        rarity: "Mythical",
        element: "Light",
        magicalAbility: "Creates whatever the user wishes."
    },
    {
        name: "Rubber chicken",
        price: 12,
        rarity: "Common",
        element: "N/A",
        magicalAbility: "User takes no damage from chickens. Chicken now taste like rubber."
    }
];

// Trial 2: The inventory inspection

console.log(artifacts[0]["name"]);
console.log(artifacts[1]["price"]);
console.log(artifacts[2]["magicalAbility"]);
console.log(artifacts[1]);

// Trial 3: Tony's records

const tony = {
    name: "Tony",
    village: "Dali",
    shop: {
        name: "Rich People Paradise",
        reputation: "Poor customer service, makes more money than emperors.",
        inventorySize: 50
    }
};

console.log(tony["village"]);

tony["shop"]["reputation"] = "Excellent customer service, no shady marketing here"

tony["shop"]["inventorySize"] += 50

tony["shop"]["specialty"] = "artifact creation"

console.log(tony["shop"]);

// Trial 4: Dialogue engineering

const tonyDialogue = {
    greetings: [
        "Welcome! (looks at clothes) Goodbye.",
        "Nice to meet you. I'm Tony.",
        "Tony here. Show me a fat wallet or disappear."
    ],
    reactions: [
        "Hold on now! You might be on to something.",
        "What? You act as if I had high expectations for you.",
        "Poor people sure are persistant."
    ],
    farewells: [
        "Good riddance. Don't come again!",
        "It was a pleasure doing business with you."
    ]
};

console.log(tonyDialogue["greetings"][1]);
console.log(tonyDialogue["reactions"][2]);

tonyDialogue["farewells"][0] = "Please disappear. Your brokeness is contageous."

console.log(tonyDialogue["farewells"]);

// Trial 5: The final examination

console.log("magicalAbility" in artifacts[0]);
console.log("weight" in artifacts[1]);

delete artifacts[2]["element"];

console.log(artifacts[2]);

console.log("element" in artifacts[2]);