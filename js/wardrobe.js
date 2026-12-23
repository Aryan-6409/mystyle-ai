
/* ===================================
   MYSTYLE AI - DIGITAL WARDROBE
=================================== */

// Load saved clothes
let clothes = JSON.parse(
    localStorage.getItem("myClothes") || "[]"
);

// Save wardrobe
function saveClothes() {
    localStorage.setItem(
        "myClothes",
        JSON.stringify(clothes)
    );
}

// Display wardrobe
function renderWardrobe() {

    const area = document.getElementById("wardrobe");

    area.innerHTML = "";

    if (clothes.length === 0) {
        area.innerHTML =
            '<p class="empty">Your wardrobe is empty. Upload your first clothing item!</p>';
        return;
    }

    clothes.forEach((item, index) => {

        const card = document.createElement("div");
        card.className = "item";

        const img = document.createElement("img");
        img.src = item.image;
        img.alt = item.name;

        const name = document.createElement("p");
        name.textContent = item.name;

        const category = document.createElement("p");
        category.textContent = item.category;
        category.style.color = "#b99aff";

        const wearButton = document.createElement("button");
        wearButton.textContent = "Wear";
        wearButton.className = "main-button";

        wearButton.onclick = function() {
            addToOutfit(index);
        };

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.onclick = function() {
            deleteClothes(index);
        };

        card.appendChild(img);
        card.appendChild(name);
        card.appendChild(category);
        card.appendChild(wearButton);
        card.appendChild(deleteButton);

        area.appendChild(card);

    });
}

// Upload clothing
function addClothes() {

    const name = document.getElementById("itemName").value.trim();

    const category = document.getElementById("category").value;

    const file = document.getElementById("photo").files[0];

    if (!name || !file) {
        alert("Please enter a clothing name and select a photo!");
        return;
    }

    if (!file.type.startsWith("image/")) {
        alert("Please select a valid image.");
        return;
    }

    if (file.size > 2 * 1024 * 1024) {
        alert("Image must be smaller than 2 MB.");
        return;
    }

    const reader = new FileReader();

    reader.onload = function(event) {

        clothes.push({
            id: Date.now(),
            name: name,
            category: category,
            image: event.target.result
        });

        saveClothes();

        renderWardrobe();

        document.getElementById("itemName").value = "";
        document.getElementById("photo").value = "";

        alert("Clothing added successfully!");
    };

    reader.onerror = function() {
        alert("Unable to read this image. Please try again.");
    };

    reader.readAsDataURL(file);
}

// Delete clothing
function deleteClothes(index) {

    if (!confirm("Are you sure you want to delete this clothing?")) {
        return;
    }

    clothes.splice(index, 1);

    saveClothes();

    renderWardrobe();
}
