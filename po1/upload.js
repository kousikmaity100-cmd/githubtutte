[4:26 pm, 4/1/2026] Kousik Maity: const gallery = document.getElementById("myGallery");
const currentUser = localStorage.getItem("currentUser");

if (!currentUser) {
  window.location.href = "login.html";
}

function uploadImage() {
  const file = document.getElementById("image").files[0];
  const reader = new FileReader();

  reader.onload = function () {
    let images = JSON.parse(localStorage.getItem("images")) || [];
    images.push({ user: currentUser, img: reader.result });
    localStorage.setItem("images", JSON.stringify(images));
    displayMyImages();
  };

  reader.readAsDataURL(file);
}

function displayMyImages() {
  gallery.innerHTML = "";
  let images = JSON.parse(localStorage.getItem("images")) || [];
  images.filter(i => i.user === currentUser)
        .forEach(i => {
          let img = document.createElement("img");
          img.src = i.img;
          gallery.appendChild(img);
        });
}

displayMyImages();
