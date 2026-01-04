const params = new URLSearchParams(window.location.search);
const username = params.get("user");

document.getElementById("userTitle").innerText =
  "Public Gallery of " + username;

const gallery = document.getElementById("gallery");
const images = JSON.parse(localStorage.getItem("images")) || [];

images.filter(i => i.user === username)
      .forEach(i => {
        let img = document.createElement("img");
        img.src = i.img;
        gallery.appendChild(img);
      });