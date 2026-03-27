const add = document.getElementById("add-btn");
const input = document.getElementById("task");
const list = document.getElementById("ul");

add.onclick = function() {

    if(input.value.trim() === ""){
        alert("Please enter a task");
        return;
    }

    const checkBox = document.createElement("input");
    checkBox.type = "checkbox";

    const span = document.createElement("span");
    span.textContent = input.value;

    const div = document.createElement("div");
    div.className = "task-left-panel";
    div.appendChild(checkBox);
    div.appendChild(span);

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = '❌';

    const task = document.createElement("li");
    task.appendChild(div);
    task.appendChild(deleteBtn);

    list.appendChild(task);

    input.value = "";

    checkBox.onclick = function() {
        span.classList.toggle("completed");
    }

    deleteBtn.onclick = function() {
        task.remove();
        //list.removeChild(task);
    }



}