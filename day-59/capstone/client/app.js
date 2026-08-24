// Task Manager frontend — talks to the Express API served from the same origin.

const taskForm = document.getElementById('taskForm');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');
const taskCount = document.getElementById('taskCount');
const statusEl = document.getElementById('status');

let tasks = [];

function render() {
  taskList.innerHTML = '';

  tasks.forEach((task) => {
    const li = document.createElement('li');
    li.dataset.id = task.id;
    if (task.done) {
      li.classList.add('done');
    }

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.done;
    checkbox.className = 'toggle';

    const span = document.createElement('span');
    span.textContent = task.title;

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'x';
    deleteBtn.className = 'delete';

    li.append(checkbox, span, deleteBtn);
    taskList.appendChild(li);
  });

  const remaining = tasks.filter((task) => !task.done).length;
  taskCount.textContent = `${remaining} task(s) remaining`;
}

async function loadTasks() {
  statusEl.textContent = 'Loading...';
  try {
    const response = await fetch('/tasks');
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    tasks = await response.json();
    statusEl.textContent = '';
    render();
  } catch (error) {
    statusEl.textContent = `Failed to load tasks: ${error.message}`;
  }
}

async function addTask(title) {
  statusEl.textContent = '';
  try {
    const response = await fetch('/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title }),
    });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const newTask = await response.json();
    tasks.push(newTask);
    render();
  } catch (error) {
    statusEl.textContent = `Failed to add task: ${error.message}`;
  }
}

async function toggleTask(id) {
  statusEl.textContent = '';
  try {
    const response = await fetch(`/tasks/${id}/toggle`, { method: 'PATCH' });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const updated = await response.json();
    const task = tasks.find((t) => t.id === id);
    task.done = updated.done;
    render();
  } catch (error) {
    statusEl.textContent = `Failed to update task: ${error.message}`;
  }
}

async function deleteTask(id) {
  statusEl.textContent = '';
  try {
    const response = await fetch(`/tasks/${id}`, { method: 'DELETE' });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    tasks = tasks.filter((t) => t.id !== id);
    render();
  } catch (error) {
    statusEl.textContent = `Failed to delete task: ${error.message}`;
  }
}

taskForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const title = taskInput.value.trim();
  if (title) {
    addTask(title);
    taskInput.value = '';
  }
});

// One delegated listener handles both the checkbox and delete button for
// every task, including ones added after the page first loaded (Day 24/29).
taskList.addEventListener('click', (event) => {
  const li = event.target.closest('li');
  if (!li) return;
  const id = Number(li.dataset.id);

  if (event.target.classList.contains('toggle')) {
    toggleTask(id);
  } else if (event.target.classList.contains('delete')) {
    deleteTask(id);
  }
});

loadTasks();
