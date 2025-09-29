const todoForm = document.querySelector(".todo-form");
const taskInput = document.querySelector(".input");
const taskLists = document.querySelector(".task-list");
const errorInput = document.querySelector("#errorMsg");

console.log(taskLists);

// mảng lưu danh sách công việc phải làm
const tasks = JSON.parse(localStorage.getItem("tasks")) ?? [];

todoForm.onsubmit = (e) => {
  e.preventDefault();
  //   console.log(123);
  const newTask = {
    name: taskInput.value.trim(),
    isComplete: false,
  };

  // check input không để trống
  if (!newTask.name) {
    showError("Công việc không được để trống");
    return;
  }

  // check không được trùng
  const existTask = tasks.find((task) => task.name === newTask.name);
  if (existTask) {
    showError(`Công việc ${existTask.name} đã tồn tại`);
    return;
  }

  taskInput.value = "";
  showError("");

  //   thêm công việc mới vào tasks
  console.log(tasks);
  tasks.unshift(newTask);
  console.log(JSON.stringify(newTask));

  //   lưu vào localStorage
  localStorage.setItem("tasks", JSON.stringify(tasks));

  // render tasks
  renderTasks();
};

function renderTasks() {
  if (!tasks.length) {
    const item = document.createElement("li");
    item.className = "task-item";
    item.textContent = "Danh sách việc trống!!!";
    console.log(item);
    taskLists.appendChild(item);
    console.log(taskLists);
    return;
  }

  taskLists.innerHTML = "";

  tasks.forEach((task) => {
    const item = document.createElement("li");
    item.className = "task-item";

    const title = document.createElement("span");
    title.className = "task-title";
    title.textContent = task.name;
    item.appendChild(title);

    const action = document.createElement("div");
    action.className = "task-action";
    item.appendChild(action);

    [
      { cls: "edit", text: "Edit" },
      { cls: "done", text: "Mark as done" },
      { cls: "delete", text: "Delete" },
    ].forEach(({ cls, text }) => {
      const btn = document.createElement("button");
      btn.className = `task-btn ${cls}`;
      btn.textContent = text;
      action.appendChild(btn);
    });

    taskLists.appendChild(item);
  });

  // const html = tasks
  //   .map((task) => {
  //     return `<li>${task.name}</li>`;
  //   })
  //   .join("");
  // console.log(html);
  // taskLists.innerHTML = html;
}

function showError(text) {
  const textEl = errorInput.querySelector(".text");
  textEl.textContent = text;
  if (text) {
    textEl.textContent = text;
    errorInput.style.display = "block";
  } else {
    errorInput.style.display = "none";
  }
}

// function escapeHTML(str) {
//   const escape = document.querySelector("#escape"); // cần tạo phần tử #escape bên HTML
//   escape.innerHTML = str; // Tự động escape HTML
//   const result = escape.innerHTML; // Lấy ra HTML
//   escape.innerHTML = ""; // Xóa bỏ nội dung thẻ
//   return result;
// }

renderTasks();
