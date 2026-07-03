//alert("Welcome All")
//function student (){
// alert("welcome all")
//}
//confirm("hi")
function student() {
    var result = confirm("Are you sure you want to proceed?");
    if (result) {
       alert("Virat Kohli.");
    } else {
        alert("Dhoni.");
    }
}
//prompt("Enter your name:");
function student(){
    let name = prompt("Enter student name");
    let age = prompt("Enter age");
    alert(
        "Student name : " + name + 
        "\nAge : " + age
    );
    
}

function student(){
    setTimeout(function() {
        alert("Hello, World!");
    }, 3000);
}
setInterval(student, 1000);
function student() {
    
        let name = new Date();
        document.getElementById("clock").innerHTML = name.toLocaleTimeString();
}

function student() {
    setTimeout(function() {
 window.location.href=("https://www.google.com");
}, 1000);
}








