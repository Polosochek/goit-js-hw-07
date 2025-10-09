const list=document.getElementById("categories")
const items=document.getElementsByClassName("item")
console.log(`Numbers of elements: ${items.length}`);
for (const item of items) {
  const titles = item.querySelectorAll("h2");
  const elements=item.querySelectorAll("ul li")
  titles.forEach(title => {
    console.log(`Category: ${title.textContent}`);
    console.log(`Elements: ${elements.length}`);
})
}
console.log("Ох, відчуваю я щось в коді намудрив не зовсім те що треба, але по суті логіка вірна")
