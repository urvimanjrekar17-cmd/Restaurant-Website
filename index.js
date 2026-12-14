  let li= document.getElementById("lisignin")

let signin=document.getElementById("I1")
signin.addEventListener("click",Hello)
    
    
    function Hello(){
 if(li.style.display=="block"){
   li.style.display="none"
}else{
    li.style.display="block"
}
    

}

let list = document.getElementById("options");
let dot = document.getElementById("dots");
let items = document.querySelectorAll(".child");



dot.addEventListener("click", function () {

    if (list.style.display == "block") {
        list.style.display = "none";
    }
    else {
        list.style.display = "block";
    }

});

items.forEach(function(item) {
    item.addEventListener("click", function() {
        list.style.display = "none";
    });
});