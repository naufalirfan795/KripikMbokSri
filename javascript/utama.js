document.addEventListener("DOMContentLoaded", function () {
  const modal = document.getElementById("productModal");
  const overlay = document.getElementById("productOverlay");

  window.openProduct = function (img, title, desc, price) {
    console.log(img, title, desc, price);

    document.getElementById("modalImg").src = img;
    document.getElementById("modalTitle").innerText = title;
    document.getElementById("modalDesc").innerText = desc;
    document.getElementById("modalPrice").innerText = price;

    modal.classList.add("active");
    overlay.classList.add("active");
  };

  window.closeProduct = function () {
    modal.classList.remove("active");
    overlay.classList.remove("active");
  };

  overlay.addEventListener("click", closeProduct);
});
