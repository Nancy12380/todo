function addTask() {
    let input = document.getElementById("taskInput");

    let task = input.value;
    if(task ==="") {
        alert("Please enter a task!");
        return;
    }
    let li = document.createElement("li");
    let span = document.createElement("span");
    span.textContent = task;

    span.onclick = function() {
        span.classList.toggle("completed");
        updateCount();
    };
    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";
    deleteBtn.onclick = function() {
        li.remove();
        updateCount();
    };

    li.appendChild(span);
    li.appendChild(deleteBtn);
    document.getElementById("taskList").appendChild(li);
    input.value ="";
    updateCount();
}
function updateCount() {
    let tasks = document.querySelectorAll("#taskList li");
    let total = tasks.length;
    document.getElementById("taskCount").textContent = "Total Tasks:" + total;
}