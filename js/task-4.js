const but=document.getElementsByClassName("login-form")[0];
const email=document.getElementsByName("email")[0];
const password=document.getElementsByName("password")[0];

but.addEventListener("submit", function(event){
    event.preventDefault();
    if(email.value.trim()===""||password.value.trim()===""){
        alert("All form fields must be filled in");
        
    }
    else{
        const storage={
            email:email.value.trim(),
            password:password.value.trim(),
        };
        console.log(storage);
        but.reset(); 
        
    }
})
