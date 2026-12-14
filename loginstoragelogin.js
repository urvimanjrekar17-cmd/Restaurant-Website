function loginn() {
    if (myfunction() == false) {
        return;
    }

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    let allinfo = JSON.parse(localStorage.getItem("user")) || [];

    if (allinfo.some((val) => {
        return val.email == email && val.password == password;
    })) {

        alert("Login successfully");
        window.location.href = "index.html";

    }
    else {
        alert("Login failed");
    }
}