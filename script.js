function upDate(previewPic) {
    console.log("Hovered on:", previewPic.alt);
    let imageDiv = document.getElementById("image");
    imageDiv.textContent = previewPic.alt;
    imageDiv.style.backgroundImage = `url(${previewPic.src})`;
}

function undo() {
    let imageDiv = document.getElementById("image");
    imageDiv.textContent = "Hover over an image below to display here.";
    imageDiv.style.backgroundImage = "url('')";
}