var tasks = [];

function saveTask() {
  var name = document.getElementById("task").value;
  var category = document.getElementById("category").value;
  var date = document.getElementById("date").value;

  if (name == "") {
    document.getElementById("msg").innerHTML = "Task name cannot be empty.";
    return;
  }
  if (date == "") {
    date = "No date";
  } else {
    var p = date.split("-");
    date = p[2] + "-" + p[1] + "-" + p[0];
  }

  document.getElementById("msg").innerHTML = "";
  tasks.push({ name: name, category: category, date: date, finished: false });
  document.getElementById("task").value = "";
  document.getElementById("date").value = "";
  showTasks();
}

function showTasks() {
  var list = document.getElementById("list");
  list.innerHTML = "";

  for (var i = 0; i < tasks.length; i++) {
    var t = tasks[i];
    var cls = t.finished ? "finished" : "";
    var btn = t.finished ? "Undo" : "Done";
    list.innerHTML += "<li><span class='" + cls + "'>" + t.name +
      " [" + t.category + "] - Due: " + t.date + "</span> " +
      "<button onclick='changeStatus(" + i + ")'>" + btn + "</button> " +
      "<button onclick='removeTask(" + i + ")'>Remove</button></li>";
  }
  updateCount();
}

function changeStatus(i) {
  tasks[i].finished = !tasks[i].finished;
  showTasks();
}

function removeTask(i) {
  tasks.splice(i, 1);
  showTasks();
}

function updateCount() {
  var done = 0;
  for (var i = 0; i < tasks.length; i++) {
    if (tasks[i].finished == true) { done++; }
  }
  document.getElementById("total").innerHTML = tasks.length;
  document.getElementById("done").innerHTML = done;
  document.getElementById("left").innerHTML = tasks.length - done;
}
