let email = document.getElementById("email")
let num = document.getElementById("pnumber")
let usernm = document.getElementById("username")
let fname = document.getElementById("fname")
let lname = document.getElementById("lname")
let pass=document.getElementById("password")
let cpass=document.getElementById("repassword")
let a = /^[A-Za-z0-9]{5,15}$/
let b = /^[A-Za-z]+$/
let c=/^[a-z]{5,15}$/

function myfunction() {

    // for email

    if (email.value == "") {
        document.getElementById("error").innerHTML = "email required!"
        return false;
    } else if (email.value.indexOf('@') <= 0) {
        document.getElementById("error").innerHTML = "enter the correct email id"
        return false;
    }

    if (email.value.charAt(email.value.length - 4) != '.') {
        return false;

    }
    //for number

    if (num.value == "") {
        document.getElementById("numerror").innerHTML = "number required!!"
        return false;

    }
    else if (num.value.length != 10) {
        document.getElementById("numerror").innerHTML = " number limit musdt be 10"
        return false;
    } else if (!(num.value.startsWith(6) || num.value.startsWith(7) || num.value.startsWith(8) || num.value.startsWith(9))) {
        document.getElementById("numerror").innerHTML = "enter the correct Number "
        return false;
    }
    else {
        document.getElementById("numerror").innerHTML = ""
    }

    //  for username

    if (usernm.value == "") {
        document.getElementById("useradd").innerHTML = "Enter The Valid UserName"
        return false;
    } else if (!(usernm.value.match(a))) {
        document.getElementById("useradd").innerHTML = "Enter The Valid UserName"
        return false;
    } else {
        document.getElementById("useradd").innerHTML = ""

    }
    //for firstname
    if (fname.value == "") {
        document.getElementById("nerror").innerHTML = "Enter Valid Name"
        return false;
    } else if (!(fname.value.match(b))) {
        document.getElementById("nerror").innerHTML = "Enter Valid Name"
        return false;
    } else {
        document.getElementById("nerror").innerHTML = ""

    }
    // for last name
    if (lname.value == "") {
        document.getElementById("lerror").innerHTML = "Enter Valid Last Name"
        return false;
    } else if (!(lname.value.match(b))) {
        document.getElementById("lerror").innerHTML = "Enter Valid Last Name"
        return false;
    } else {
        document.getElementById("lerror").innerHTML = ""
        
    }
//for password
if(pass.value==""){
    document.getElementById("passerror").innerHTML="Enter The Password"
    return false;}
// }else if(!(pass.value.match(a))){
//      document.getElementById("passerror").innerHTML="password must contain 5-15 character"
//     return false;}
    else if(!(pass.value.match(c)||pass.value.match(a))){
        document.getElementById("passerror").innerHTML="Enter the valis Password"
return false;

}else{
    document.getElementById("passerror").innerHTML=" "

}


// for repassword
if(cpass.value==""){
    document.getElementById("repasserror").innerHTML="Enter The Password"
    return false;
}else if(!(cpass.value.match(a))){
     document.getElementById("repasserror").innerHTML="Enter The Password"
    return false;

}else if(cpass.value != pass.value){
    document.getElementById("repasserror").innerHTML="Enter The Same Password"
    return false;}
else{
    document.getElementById("repasserror").innerHTML=""
    return true;
}


}

function one() {
    if (email.value != "") {
        document.getElementById("error").innerHTML = "";
    }
}
function foru(){
    if(usernm!=""){
        document.getElementById("useradd").innerHTML=""
    }
}
function forpass(){
    if(pass.value!=""){
        document.getElementById("passerror").innerHTML=""
    }

}
function forrepass(){
    if(cpass.value!=""){
        document.getElementById("repasserror").innerHTML=""
    }
    
}
function forfname(){
    if(fname.value!=""){
        document.getElementById("nerror").innerHTML=""
    }
    
}
function forlname(){
    if(lname.value!=""){
        document.getElementById("lerror").innerHTML=""
    }
    
}
function fornum(){
    if(num.value!=""){
        document.getElementById("numerror").innerHTML=""
    }
    
}