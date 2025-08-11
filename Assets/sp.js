let inputmain = document.getElementById("inputmain");
let addtaskbox = document.getElementById("addtaskbox");
let tasklist = document.getElementById("taskList");
let arr = JSON.parse(localStorage.getItem("tasks")) || [];
let count;

function addtask() {
  let tasks = addtaskbox.value;

  if (tasks === "") {
    alert("Please enter a task");
  } else {
    count=0;
    createtask(tasks);
    savetaske(tasks);
    addtaskbox.value = "";
  }
}

function createtask(tasks) {
  let li = document.createElement("li");
  li.innerHTML = tasks;
  if (count === 1) {
    li.innerHTML = tasks.tasks;
  }

  li.setAttribute(
    "class",
    "d-flex justify-content-between align-items-center m-1 rounded text-break overflow-wrap: break-word list "
  );
  tasklist.appendChild(li);

  let select = document.createElement("input");
  select.setAttribute("type", "checkbox");
  select.setAttribute("class", "select");
  select.setAttribute("onchange", "check()");
  select.checked = tasks.status;
  li.appendChild(select);

  let removebtn = document.createElement("input");
  removebtn.setAttribute("type", "button");
  removebtn.setAttribute("value", "Remove");
  removebtn.setAttribute("class", "btn btn-danger btnremove");
  removebtn.setAttribute("onclick", "removetask(event)");
  li.appendChild(removebtn);
}

function savetaske(tasks) {
    let object = {};
    object.tasks = tasks;
    object.status = false;
  arr.push(object);
  localStorage.setItem("tasks", JSON.stringify(arr));
}

function removetask(event) {
  const listItem = event.target.closest("li");
  if (listItem) {
    const listText = listItem.childNodes[0].nodeValue.trim();
    listItem.remove();
    arr = arr.filter((x) => x.task !== listText);
    localStorage.setItem("tasks", JSON.stringify(arr));
  }
}

function loadTasks() {
  count = 1;
  arr.forEach(createtask);
}

function check() {
  let selected = document.getElementsByClassName("select");
  for (let i = 0; i < selected.length; i++) {
    arr[i].status = selected[i].checked;
  }
  localStorage.setItem("tasks", JSON.stringify(arr));
}

function filter(condition) {
  if (condition === null) {
    location.reload();
  } else {
    tasklist.innerHTML = "";
    count = 1;
    let filtered = arr.filter((x) => x.status == condition);
    filtered.forEach(createtask);
  }
}

loadTasks();
