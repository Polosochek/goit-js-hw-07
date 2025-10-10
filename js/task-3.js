const input=document.getElementById("name-input");
const outPut=document.getElementById("name-output");
const defaultName="Anonymous";
input.addEventListener("input", function(){
if(input.value.trim()===""){
    outPut.textContent=defaultName;
}
else{
    outPut.textContent=input.value.trim();
}
})