let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks(filter="all"){

    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    tasks.forEach((task,index)=>{

        if(filter==="active" && task.completed) return;
        if(filter==="completed" && !task.completed) return;

        const li = document.createElement("li");

        li.innerHTML = `
            <span class="${task.completed ? 'completed' : ''}">
                ${task.text}
            </span>

            <button onclick="toggleTask(${index})">
                ✔
            </button>

            <button onclick="editTask(${index})">
                Edit
            </button>

            <button onclick="deleteTask(${index})">
                Delete
            </button>
        `;

        taskList.appendChild(li);
    });
}

function addTask(){

    const input = document.getElementById("taskInput");

    if(input.value.trim()==="") return;

    tasks.push({
        text: input.value,
        completed:false
    });

    saveTasks();
    renderTasks();

    input.value="";
}

function toggleTask(index){
    tasks[index].completed =
    !tasks[index].completed;

    saveTasks();
    renderTasks();
}

function deleteTask(index){
    tasks.splice(index,1);

    saveTasks();
    renderTasks();
}

function editTask(index){

    const newText =
    prompt("Edit Task", tasks[index].text);

    if(newText){
        tasks[index].text = newText;

        saveTasks();
        renderTasks();
    }
}

function filterTasks(type){
    renderTasks(type);
}

renderTasks();
