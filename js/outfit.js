
/* =================================
   MYSTYLE AI - OUTFIT STUDIO
================================= */

let outfit = [];

// Add clothing to outfit
function addToOutfit(index) {

    const item = clothes[index];

    // Replace previous item from same category
    outfit = outfit.filter(
        existing => existing.category !== item.category
    );

    outfit.push(item);

    renderOutfit();
}

// Display selected outfit
function renderOutfit() {

    const area = document.getElementById("preview");

    area.innerHTML = "";

    if (outfit.length === 0) {

        area.innerHTML =
            '<p class="empty">Select clothes to create your outfit.</p>';

        return;
    }

    outfit.forEach((item, index) => {

        const card = document.createElement("div");

        card.className = "item";

        const img = document.createElement("img");

        img.src = item.image;

        img.alt = item.name;

        const name = document.createElement("p");

        name.textContent = item.name;

        const category = document.createElement("p");

        category.textContent = item.category;

        const removeButton = document.createElement("button");

        removeButton.textContent = "Remove";

        removeButton.onclick = function() {

            outfit.splice(index, 1);

            renderOutfit();

        };

        card.appendChild(img);

        card.appendChild(name);

        card.appendChild(category);

        card.appendChild(removeButton);

        area.appendChild(card);

    });

}

// Clear complete outfit
function clearOutfit() {

    outfit = [];

    renderOutfit();

}

// Save current outfit
function saveOutfit() {

    if (outfit.length === 0) {

        alert("Please select some clothes first!");

        return;
    }

    let savedOutfits = JSON.parse(
        localStorage.getItem("savedOutfits") || "[]"
    );

    savedOutfits.push({
        id: Date.now(),
        date: new Date().toLocaleDateString(),
        items: outfit.map(item => item.id)
    });

    localStorage.setItem(
        "savedOutfits",
        JSON.stringify(savedOutfits)
    );

    alert("Your outfit has been saved!");
}
