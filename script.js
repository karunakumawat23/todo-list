
const taskPopup = document.getElementById('task-popup') || document.getElementById('popup');
const saveBtn = document.querySelector(".save-btn");

if (!localStorage.getItem("tasks")) {
    localStorage.setItem("tasks", JSON.stringify([]));
}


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


function logout() {
    localStorage.removeItem("loggedInUser");
    window.location.href = "index.html";
}

if (window.location.pathname.includes("home.html")) {
    if (!localStorage.getItem("loggedInUser")) {
        window.location.href = "index.html";
    }
}



function openPopup() {
    if (taskPopup) {
        taskPopup.style.display = "flex"; 
    }

    saveBtn.onclick = saveTask; 
}

function closePopup() {
    if (taskPopup) {
        taskPopup.style.display = "none"; 
    }
   
    document.getElementById("taskTitle").value = "";
    document.getElementById("taskDesc").value = "";
  
    saveBtn.onclick = saveTask;
}


if (taskPopup) {
    window.onclick = function(event) {
        if (event.target === taskPopup) {
            closePopup();
        }
    }
}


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
}


function loadTasks() {
    let pendingDiv = document.getElementById("pendingTasks");
    let completedDiv = document.getElementById("completedTasks");

    if (!pendingDiv || !completedDiv) return; 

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
                    : `<button class="complete-btn" onclick="completeTask(${task.id})">Complete</button>
                       <button class="edit-btn" onclick="editTask(${task.id})">Edit</button>`
                }
                <button class="delete-btn" onclick="deleteTask(${task.id})">Delete</button>
            </div>
        `;

        if (task.completed)
            completedDiv.innerHTML += box;
        else
            pendingDiv.innerHTML += box;
    });
}


function completeTask(id) {
    let tasks = JSON.parse(localStorage.getItem("tasks"));

    tasks = tasks.map(t => {
        if (t.id === id) t.completed = true;
        return t;
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
    loadTasks();
}


function deleteTask(id) {
    let tasks = JSON.parse(localStorage.getItem("tasks"));

    tasks = tasks.filter(t => t.id !== id);

    localStorage.setItem("tasks", JSON.stringify(tasks));
    loadTasks();
}


function editTask(id) {
    let tasks = JSON.parse(localStorage.getItem("tasks"));
    let task = tasks.find(t => t.id === id);

    if (!task) return;

    openPopup(); 
    document.getElementById("taskTitle").value = task.title;
    document.getElementById("taskDesc").value = task.desc;
    saveBtn.onclick = function() {
        let newTitle = document.getElementById("taskTitle").value.trim();
        let newDesc = document.getElementById("taskDesc").value.trim();

        if (newTitle === "" || newDesc === "") {
            alert("Enter all details");
            return;
        }
        task.title = newTitle;
        task.desc = newDesc;

        localStorage.setItem("tasks", JSON.stringify(tasks));
        
        closePopup();
        loadTasks();

    };
}

if (window.location.pathname.includes("home.html")) {
    loadTasks();
}