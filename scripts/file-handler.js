let cardOutput = document.getElementById("card-image");
let cardInput = document.getElementById("card-upload");

cardInput.onchange = function() {
    cardOutput.src = URL.createObjectURL(cardInput.files[0]);
}