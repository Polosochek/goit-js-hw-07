function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}
const but=document.getElementsByClassName("change-color")[0];
const body=document.querySelector("body");
const span=document.getElementsByClassName("color")[0];
but.addEventListener("click", function(){
body.style.backgroundColor=getRandomHexColor();
span.textContent=body.style.backgroundColor;
})