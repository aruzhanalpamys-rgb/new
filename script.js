const right = document.querySelector(".next");
const right1 = document.querySelector(".next1");
const left = document.querySelector(".previous");
const left1 = document.querySelector(".previous1");
const hamburgerBtn = document.querySelector(".hamburgericon");
const burger = document.querySelector(".burger");
const closeBtn = document.querySelector(".close");

hamburgerBtn.addEventListener("click", function () {
  burger.classList.toggle("hidden");
  hamburgerBtn.style.display = "none";
  closeBtn.style.display = "block";
  closeBtn.style.width = "30px";
  closeBtn.style.height = "30px";
  closeBtn.classList.add("rotate");
});
closeBtn.addEventListener("click", function () {
  burger.classList.toggle("hidden");
  hamburgerBtn.style.display = "block";
  closeBtn.style.display = "none";
});
