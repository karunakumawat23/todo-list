/* ===========================
   LOGIN / LOGOUT
=========================== */

// login
function loginUser() {
    let user = document.getElementById("username").value.trim();
    let pass = document.getElementById("password").value.trim();

    if (user === "" || pass === "") {
        alert("Enter username & password");
        return;
    }

    localStorage.setItem("loggedInUser", user);
    window.location.href = "home.html";
}

// logout
function logout() {
    localStorage.removeItem("loggedInUser");
    window.location.href = "index.html";
}

// home page open without login prevent
if (window.location.pathname.includes("home.html")) {
    if (!localStorage.getItem("loggedInUser")) {
        window.location.href = "index.html";
    }
}

/* ===========================
   REMOVE OLD TASKS + INITIALISE STORAGE
=========================== */

if (!localStorage.getItem("tasks")) {
    localStorage.setItem("tasks", JSON.stringify([]));
}

/* ===========================
   POPUP
=========================== */

let popup = document.getElementById("popup");

function openPopup() {
    popup.style.display = "block";
}

function closePopup() {
    popup.style.display = "none";
}

/* ===========================
   ADD TASK
=========================== */

function saveTask() {
    let title = document.getElementById("taskTitle").value.trim();
    let desc = document.getElementById("taskDesc").value.trim();

    if (title === "" || desc === "") {
        alert("Enter all details");
        return;
    }

    let tasks = JSON.parse(localStorage.getItem("tasks"));

    tasks.push({
        id: Date.now(),
        title: title,
        desc: desc,
        completed: false
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));

    closePopup();
    loadTasks();

    // Reset save button to default
    document.querySelector(".save-btn").onclick = saveTask;
}

/* ===========================
   LOAD TASKS
=========================== */

function loadTasks() {
    let pendingDiv = document.getElementById("pendingTasks");
    let completedDiv = document.getElementById("completedTasks");

    if (!pendingDiv) return; // if not home page

    pendingDiv.innerHTML = "";
    completedDiv.innerHTML = "";

    let tasks = JSON.parse(localStorage.getItem("tasks"));

    tasks.forEach(task => {
        let box = `
            <div class="task-box">
                <h3>${task.title}</h3>
                <p>${task.desc}</p>
                ${
                    task.completed 
                    ? "" 
                    : `<button onclick="completeTask(${task.id})">Complete</button>
                       <button onclick="editTask(${task.id})">Edit</button>`
                }
                <button onclick="deleteTask(${task.id})">Delete</button>
            </div>
        `;

        if (task.completed)
            completedDiv.innerHTML += box;
        else
            pendingDiv.innerHTML += box;
    });
}

loadTasks();

/* ===========================
   COMPLETE TASK
=========================== */

function completeTask(id) {
    let tasks = JSON.parse(localStorage.getItem("tasks"));

    tasks = tasks.map(t => {
        if (t.id === id) t.completed = true;
        return t;
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
    loadTasks();
}

/* ===========================
   DELETE TASK
=========================== */

function deleteTask(id) {
    let tasks = JSON.parse(localStorage.getItem("tasks"));

    tasks = tasks.filter(t => t.id !== id);

    localStorage.setItem("tasks", JSON.stringify(tasks));
    loadTasks();
}

/* ===========================
   EDIT TASK
=========================== */

function editTask(id) {
    let tasks = JSON.parse(localStorage.getItem("tasks"));
    let task = tasks.find(t => t.id === id);

    if (!task) return;

    // Open popup with current values
    openPopup();
    document.getElementById("taskTitle").value = task.title;
    document.getElementById("taskDesc").value = task.desc;

    // Change save button functionality
    let saveBtn = document.querySelector(".save-btn");
    saveBtn.onclick = function() {
        let newTitle = document.getElementById("taskTitle").value.trim();
        let newDesc = document.getElementById("taskDesc").value.trim();

        if (newTitle === "" || newDesc === "") {
            alert("Enter all details");
            return;
        }

        // Update task
        task.title = newTitle;
        task.desc = newDesc;

        localStorage.setItem("tasks", JSON.stringify(tasks));
        closePopup();
        loadTasks();

        // Reset save button to default add function
        saveBtn.onclick = saveTask;
    };
}
