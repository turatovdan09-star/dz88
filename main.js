const inputCreateElement = document.querySelector("#todo-input");
const buttonCreateElement = document.querySelector("#todo-form button");
const todoListElement = document.querySelector("#todo-list");
const inputSearchElement = document.querySelector("#search");
const filterButtonsElements = document.querySelectorAll(".filters button");
const themeBtn = document.querySelector("#theme-btn");


let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let searchValue = localStorage.getItem("searchValue") || "";
let filterBy = localStorage.getItem("filterBy") || "all";

const saveToLocal = () => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
};

const saveSearch = () => {
  localStorage.setItem("searchValue", searchValue);
};

const saveFilter = () => {
  localStorage.setItem("filterBy", filterBy);
};
const renderTasks = () => {
  todoListElement.innerHTML = "";

  let customedTasks = [...tasks];
  customedTasks = customedTasks.filter((task) =>
    task.name.toLowerCase().includes(searchValue.toLowerCase()),
  );

  if (filterBy === "active")
    customedTasks = customedTasks.filter((task) => !task.isCompleted);
  else if (filterBy === "completed")
    customedTasks = customedTasks.filter((task) => task.isCompleted);

  customedTasks.forEach((task, index) => {
    const taskElement = document.createElement("li");
    todoListElement.append(taskElement);
    taskElement.classList.add("task");

    const checkboxElement = document.createElement("input");
    taskElement.append(checkboxElement);
    checkboxElement.setAttribute("type", "checkbox");

    const nameElement = document.createElement("span");
    taskElement.append(nameElement);
    nameElement.innerText = task.name;

    checkboxElement.checked = task.isCompleted;

    if (task.isCompleted) {
      taskElement.classList.add("completed");
    }

    checkboxElement.addEventListener("change", (event) => {
      task.isCompleted = event.target.checked;
      if (task.isCompleted)
        alert("Задача '" + nameElement.innerText + "' выполнено");
      saveToLocal(); 
      renderTasks();
    });

    const deleteElement = document.createElement("button");
    deleteElement.innerText = "x";
    taskElement.append(deleteElement);

    deleteElement.addEventListener("click", () => {
      const taskIndex = tasks.indexOf(task);
      if (taskIndex !== -1) {
        tasks.splice(taskIndex, 1);
      }
      saveToLocal();
      renderTasks();
    });
  });
};

const createTask = (event) => {
  event.preventDefault();

  if (!inputCreateElement.value) return alert("Введите название задачи");

  tasks.push({
    name: inputCreateElement.value.trim(),
    isCompleted: false,
  });
  inputCreateElement.value = "";
  saveToLocal();
  renderTasks();
};
const initTheme = () => {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark");
  } else {
    document.body.classList.remove("dark");
  }
};

const initFilters = () => {
  filterButtonsElements.forEach((button) => {
    button.classList.toggle("active", button.dataset.filter === filterBy);
  });
};

const initSearch = () => {
  inputSearchElement.value = searchValue;
};

if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    if (document.body.classList.contains("dark")) {
      localStorage.setItem("theme", "dark");
    } else {
      localStorage.setItem("theme", "light");
    }
  });
}
buttonCreateElement.addEventListener("click", createTask);

inputSearchElement.addEventListener("input", ({ target: { value } }) => {
  searchValue = value;
  saveSearch();
  renderTasks();
});

filterButtonsElements.forEach((button) => {
  button.addEventListener("click", ({ target }) => {
    filterButtonsElements.forEach((button) =>
      button.classList.remove("active"),
    );

    target.classList.add("active");

    filterBy = target.dataset.filter;
    saveFilter();
    renderTasks();
  });
});

initTheme();
initSearch();
initFilters();
renderTasks();
