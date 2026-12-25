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

function initGallery() {
  console.log("Gallery loaded");
  var images = document.querySelectorAll(".preview");
  for (var i = 0; i < images.length; i++) {
    images[i].setAttribute("tabindex", "0");
    images[i].onfocus = function() { upDate(this); };
    images[i].onblur = unDo;
    images[i].onmouseover = function() { upDate(this); };
    images[i].onmouseout = unDo;

  }
}
