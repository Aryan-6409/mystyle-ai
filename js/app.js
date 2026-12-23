
/* =================================
   MYSTYLE AI - MAIN APPLICATION
================================= */

// Connect upload button
document.getElementById("addButton")
    .addEventListener("click", addClothes);

// Connect clear outfit button
document.getElementById("clearButton")
    .addEventListener("click", clearOutfit);

// Display saved wardrobe
renderWardrobe();

// Display outfit studio
renderOutfit();

console.log("MyStyle AI is ready!");
