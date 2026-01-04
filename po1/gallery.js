const gallery = document.getElementById("gallery");
let images = JSON.parse(localStorage.getItem("images")) || [];

images.sort(() => 0.5 - Math.random());

images.forEach(i => {
  let img = document.createElement("img");
  img.src = i.img;
  gallery.appendChild(img);
});