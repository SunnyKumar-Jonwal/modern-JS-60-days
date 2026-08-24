// To-Do App — Starter
// Open index.html in a browser as you build this out.

const STORAGE_KEY = 'day30Tasks';

let tasks = []; // TODO: load from localStorage instead of starting empty
let currentFilter = 'all';

const taskForm = document.getElementById('taskForm');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');
const taskCount = document.getElementById('taskCount');
const filterButtons = document.querySelectorAll('.filters button');

function save() {
  // TODO: save `tasks` to localStorage under STORAGE_KEY
}

function visibleTasks() {
  // TODO: return tasks filtered by currentFilter ('all' | 'active' | 'completed')
  return tasks;
}

function render() {
  // TODO: clear #taskList, rebuild <li> elements from visibleTasks(),
  // each with a checkbox (class "toggle"), a <span> with the task text,
  // and a delete button (class "delete"); toggle the 'done' class on the
  // <li> when task.done is true. Also update #taskCount and the active
  // filter button's 'active' class.
}

function addTask(text) {
  // TODO: push a new { id, text, done: false } to tasks, save(), render()
}

function toggleTask(id) {
  // TODO: find the task by id, flip its done flag, save(), render()
}

function deleteTask(id) {
  // TODO: remove the task with this id from tasks, save(), render()
}

taskForm.addEventListener('submit', (event) => {
  event.preventDefault();
  // TODO: read taskInput, addTask() if non-empty, clear the input
});

// TODO: ONE delegated click listener on taskList handling both .toggle and
// .delete clicks — use event.target.closest('li') to find the task's id

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    currentFilter = btn.dataset.filter;
    render();
  });
});

render();
