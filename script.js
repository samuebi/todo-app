// Load todos from localStorage on page load
document.addEventListener('DOMContentLoaded', () => {
    loadTodos();
    
    // Allow adding todo with Enter key
    document.getElementById('todoInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTodo();
        }
    });
});

// Add a new todo
function addTodo() {
    const input = document.getElementById('todoInput');
    const todoText = input.value.trim();

    if (todoText === '') {
        alert('Please enter a todo!');
        return;
    }

    // Create todo object
    const todo = {
        id: Date.now(),
        text: todoText,
        completed: false
    };

    // Get existing todos
    let todos = getTodosFromStorage();
    todos.push(todo);

    // Save to localStorage
    saveTodosToStorage(todos);

    // Clear input
    input.value = '';
    input.focus();

    // Render todos
    renderTodos();
}

// Delete a todo
function deleteTodo(id) {
    let todos = getTodosFromStorage();
    todos = todos.filter(todo => todo.id !== id);
    saveTodosToStorage(todos);
    renderTodos();
}

// Toggle todo completion
function toggleTodo(id) {
    let todos = getTodosFromStorage();
    const todo = todos.find(t => t.id === id);
    if (todo) {
        todo.completed = !todo.completed;
        saveTodosToStorage(todos);
        renderTodos();
    }
}

// Get todos from localStorage
function getTodosFromStorage() {
    const todos = localStorage.getItem('todos');
    return todos ? JSON.parse(todos) : [];
}

// Save todos to localStorage
function saveTodosToStorage(todos) {
    localStorage.setItem('todos', JSON.stringify(todos));
}

// Render todos to the DOM
function renderTodos() {
    const todoList = document.getElementById('todoList');
    const todos = getTodosFromStorage();

    // Clear the list
    todoList.innerHTML = '';

    if (todos.length === 0) {
        todoList.innerHTML = '<div class="empty-message">No todos yet. Add one to get started!</div>';
        return;
    }

    // Create list items
    todos.forEach(todo => {
        const li = document.createElement('li');
        li.className = `todo-item ${todo.completed ? 'completed' : ''}`;

        li.innerHTML = `
            <span class="todo-text" onclick="toggleTodo(${todo.id})">${escapeHtml(todo.text)}</span>
            <button class="delete-btn" onclick="deleteTodo(${todo.id})">Delete</button>
        `;

        todoList.appendChild(li);
    });
}

// Load todos on page load
function loadTodos() {
    renderTodos();
}

// Escape HTML to prevent XSS attacks
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
