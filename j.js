function addTask(){

    var task = document.getElementById("taskname").value;

    var list = document.getElementById("tasklist");

    var newtask = document.createElement("li");

    newtask.innerText = task;

    list.append(newtask);

    document.getElementById("taskname").value = "";
}

function removeTask(){

    var list = document.getElementById("tasklist");

    list.lastElementChild.remove();
}