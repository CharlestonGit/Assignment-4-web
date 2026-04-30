const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");

function updateCount() {
    const total = taskList.children.length;
    const completed = document.querySelectorAll(".completed").length;
    taskCount.textContent = `Total: ${total} | Completed: ${completed}`;
}

function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Task cannot be empty!");
        return;
    }

    const li = document.createElement("li");

    // Checkbox
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    checkbox.onchange = () => {
        li.classList.toggle("completed");
        updateCount();
    };

    // Task text
    const span = document.createElement("span");
    span.textContent = taskText;

    // Buttons container
    const btnDiv = document.createElement("div");
    btnDiv.classList.add("task-buttons");

    // Edit button
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";

    editBtn.onclick = () => {
        const newText = prompt("Edit your task:", span.textContent);
        if (newText !== null && newText.trim() !== "") {
            span.textContent = newText;
        }
    };

    // Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    deleteBtn.onclick = () => {
        taskList.removeChild(li);
        updateCount();
    };

    btnDiv.appendChild(editBtn);
    btnDiv.appendChild(deleteBtn);

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(btnDiv);

    taskList.appendChild(li);

    taskInput.value = "";
    updateCount();
}