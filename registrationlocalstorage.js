






let submit = document.getElementById("b1");

submit.addEventListener("click", function() {
if(myfunction()==false){
    return;
}

    let email = document.getElementById("email").value;
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    let fname = document.getElementById("fname").value;
    let lname = document.getElementById("lname").value;

    let allinfo=new Array()
    allinfo = JSON.parse(localStorage.getItem("user")) || [];
    

    
    allinfo.some((val)=>{
        if(val.email==email){
            alert("the email alredy exist")

        }
    else {

    
        allinfo.push({
            "email": email,
            "username": username,
            "password": password,
            "first_name": fname,
            "lastname": lname
        })
    }})

    
        localStorage.setItem("user", JSON.stringify(allinfo));

        alert("Registration successful");
}

);





































