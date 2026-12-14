
let email = document.getElementById("email");
let pass = document.getElementById("password");

let a = /^[A-Za-z0-9]{5,15}$/;
let c = /^[a-z]{5,15}$/;
let emailpattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function myfunction() {

    // Email validation

    if (email.value == "") {
        document.getElementById("error").innerHTML = "Email required!";
        return false;
    }
    else if (!emailpattern.test(email.value)) {
        document.getElementById("error").innerHTML = "Enter correct email id";
        return false;
    }
    else {
        document.getElementById("error").innerHTML = "";
    }

    // Password validation

    if (pass.value == "") {
        document.getElementById("passerror").innerHTML = "Enter the Password";
        return false;
    }
    else if (!(a.test(pass.value) || c.test(pass.value))) {
        document.getElementById("passerror").innerHTML = "Enter valid Password";
        return false;
    }
    else {
        document.getElementById("passerror").innerHTML = "";
    }

    return true;
}
