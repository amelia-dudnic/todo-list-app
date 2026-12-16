let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function saveData() {
localStorage.setItem("tasks", JSON.stringify(tasks));
renderList();
};

const firstText = document.getElementById("firstText");
const secondtext = document.getElementById("secondtext");
const thirdTtext = document.getElementById("thirdText");
const fourthText = document.getElementById("fourthText");
const sixthText = document.getElementById("sixthText");

const input = document.getElementById("input");
const priorityInput = document.getElementById("priorityInput");

const firstBtn = document.getElementById("firstBtn");
const secondBtn = document.getElementById("secondBtn");

const list = document.getElementById("list");
const statsText = document.getElementById("statsText");
const clearBtn = document.getElementById("clearBtn")


function updateStats () {
    const totalCount = tasks.length;
    const completedCount = tasks.filter((task) => task.completed).length;
    const remainingCount = totalCount - completedCount;

    statsText.textContent = `${completedCount} / ${totalCount} erledigt - ${remainingCount} offen`;
    clearBtn.disabled = completedCount === 0;
 }


function renderList() {
    list.innerHTML = "";

 const indexedTasks = tasks.map((item, index) => ({ item, index }));

 const filteredTasks = indexedTasks.filter(({item}) => {
    if (currentFilter === "active") return !item.completed;
    if (currentFilter === "completed") return item.completed;
    return true;
 });

 if (filteredTasks.length === 0) {

     const emptyMessage =
        currentFilter === "completed"
      ?  "Noch keine erledigten Aufgaben." 
        : currentFilter === "active" 
        ? "Keine offenen Aufgaben - super gemacht!" 
         : "Noch keine Aufgaben vorhanden.";

         list.innerHTML = `<li class="empty-state">${emptyMessage}</li>`;

         updateStats();
         return;
 }


     filteredTasks.forEach(({item, index}) => {
        list.innerHTML += `
        <li class="${item.completed ? "completed" : ""}">
        <input type="checkbox" class="task-checkbox" data-index="${index}" ${item.completed ? "checked" : ""}>

        <span>${item.text}</span>
         

        <select 
        class="priority-select ${item.priority}"
        data-index="${index}"
        >
        
        <option value="low" ${item.priority === "low" ? "selected" : ""}>
        Niedrig
        </option>
        <option value="medium" ${item.priority === "medium" ? "selected" : ""}>
        Mittel
        </option>
        <option value="high" ${item.priority === "high" ? "selected" : ""}>
        Hoch
        </option>
        </select>

        <button class="delete-btn" data-index="${index}">✖︎</button>
         
        </li>
        `;
       
    });
   
    updateStats();

}


const filterButtons = document.querySelectorAll(".filter-btn");

 filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        currentFilter = btn.dataset.filter;
    

    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    renderList();

    });
 });

 clearBtn.addEventListener("click", function() {
    tasks = tasks.filter((task) => !task.completed);
    saveData();
    renderList();
 });
 


 list.addEventListener("click", (event) => {
    if (event.target.classList.contains("delete-btn")) {
        const index = Number(event.target.dataset.index);
        tasks.splice(index, 1);
        saveData();
        renderList();

    }
 })

 list.addEventListener("change", (event) => {
    if (event.target.classList.contains("priority-select")) {
    const index = Number(event.target.dataset.index);
    tasks[index].priority = event.target.value;
    saveData();
    renderList();

    }
 });

 list.addEventListener("change", (event) => {
    if (event.target.classList.contains("task-checkbox")) {
    const index = Number(event.target.dataset.index);
    tasks[index].completed = event.target.checked;
    saveData();
    renderList();
    }
 });


firstBtn.addEventListener("click",  function() {
    const text = input.value.trim();
    const priority = priorityInput.value;
    if (text === "") {
        alert("Please enter a task");
    } else {
        tasks.push({
            text: text,
            completed: false,
            priority: priority
        });

        saveData();
        renderList();
    }

    input.value = "";
  
});

secondBtn.addEventListener("click", function(){
    input.value = "";
    tasks = [];
    saveData();
    renderList();
});

input.addEventListener("keydown", function(event){
    
    if(event.key === "Enter") {
        const text = input.value.trim();
        const priority = priorityInput.value;

        if (text === "") {
            return;
        }

        tasks.push({
            text: text,
            completed: false,
            priority: priority
        });

        input.value = "";

        saveData();
        renderList();
    }
});

renderList();