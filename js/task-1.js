const list=document.getElementById("categories")
const items=document.getElementsByClassName("item")
console.log(`Numbers of elements: ${items.length}`);
for (const item of items) {
  const elements=item.querySelectorAll("ul li");
    const titles = item.querySelector("h2");
    console.log(`Category: ${titles.textContent}`);
    console.log(`Elements: ${elements.length}`);
}
