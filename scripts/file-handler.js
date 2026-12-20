const cardOutput = document.getElementById("card-image");
const cardInputFile = document.getElementById("card-upload");
const cardInputLink = document.getElementById("card-link");
const cardInputBtn = document.getElementById("link-btn");

cardInputFile.onchange = function() { checkFile(cardInputFile.files[0], cardInputFile.accept); }
cardInputBtn.onclick = function() { checkImage(cardInputLink.value); }

/**
 * 
 * @param {*} file - The uploaded file from the input block
 * @param {*} acceptedTypes - The accpetable file types from the accept parameter in the input block
 * @returns 
 */
function checkFile(file, acceptedTypes) {
    const extension = `.${file.name.split(".").pop().toLowerCase()}`.substring(1); // Get the extension from the end of the uploaded file

    if (!file) { // If no file was actually upload, simply exit here
        return;
    }

    if (acceptedTypes.includes(extension)) { // The file's extension matches what is allowed, and will be uploaded and displayed successfully
        cardOutput.src = URL.createObjectURL(file); 
    } else { // Reject the file if the extension does not match, and do not update the HTML element
        window.alert("An invalid file type was uploaded.");
    }
}

/**
 * Validates if the URL provided leads back to an actual image, and then displays it if it does.
 * @param {*} source - The source URL retrieved from the input box on the webpage.
 */
function checkImage(source) {
    var image = new Image();
    image.src = source;

    image.onload = function() {
        if (this.width > 0) {
            cardOutput.src = image.src;
        }
    }

    image.onerror = function() {
        window.alert("There is no valid image at this URL.");
    }
}