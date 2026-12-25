function upDate(previewPic) {
  var image = document.getElementById("image");
  image.style.backgroundImage = "url('" + previewPic.src + "')";
  image.textContent = previewPic.alt;
}

function unDo() {
  var image = document.getElementById("image");
  image.style.backgroundImage = "url('')";
  image.textContent = "Hover over an image below to display here.";
}
