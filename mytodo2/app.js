// State management
let todos = [];
let currentFilter = 'all';

// DOM elements
const todoInput = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');
const filterBtns = document.querySelectorAll('.filter-btn');
const clearCompletedBtn = document.getElementById('clearCompleted');
const taskCountEl = document.getElementById('taskCount');
const activeCountEl = document.getElementById('activeCount');

// Initialize app
function init() {
    loadTodos();
    renderTodos();
    updateStats();
    attachEventListeners();
}

// Event listeners
function attachEventListeners() {
    addBtn.addEventListener('click', addTodo);
    todoInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addTodo();
    });

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            currentFilter = btn.dataset.filter;
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderTodos();
        });
    });

    clearCompletedBtn.addEventListener('click', clearCompleted);
}

// Add new todo
function addTodo() {
    const text = todoInput.value.trim();

    if (text === '') {
        // Add shake animation to input
        todoInput.parentElement.style.animation = 'none';
        setTimeout(() => {
            todoInput.parentElement.style.animation = 'shake 0.5s ease';
        }, 10);
        return;
    }

    const todo = {
        id: Date.now(),
        text: text,
        completed: false,
        createdAt: new Date().toISOString()
    };

    todos.unshift(todo); // Add to beginning for newest first
    todoInput.value = '';
    saveTodos();
    renderTodos();
    updateStats();
}

// Toggle todo completion
function toggleTodo(id) {
    const todo = todos.find(t => t.id === id);
    if (todo) {
        todo.completed = !todo.completed;
        saveTodos();
        renderTodos();
        updateStats();
    }
}

// Delete todo
function deleteTodo(id) {
    todos = todos.filter(t => t.id !== id);
    saveTodos();
    renderTodos();
    updateStats();
}

// Clear completed todos
function clearCompleted() {
    todos = todos.filter(t => !t.completed);
    saveTodos();
    renderTodos();
    updateStats();
}

// Get filtered todos
function getFilteredTodos() {
    switch (currentFilter) {
        case 'active':
            return todos.filter(t => !t.completed);
        case 'completed':
            return todos.filter(t => t.completed);
        default:
            return todos;
    }
}

// Render todos
function renderTodos() {
    const filteredTodos = getFilteredTodos();

    if (filteredTodos.length === 0) {
        todoList.innerHTML = `
            <li class="empty-state">
                ${currentFilter === 'all' ? 'NO_TASKS_FOUND // START_BY_ADDING_ONE' :
                  currentFilter === 'active' ? 'NO_ACTIVE_TASKS // ALL_COMPLETED' :
                  'NO_COMPLETED_TASKS // KEEP_WORKING'}
            </li>
        `;
        return;
    }

    todoList.innerHTML = filteredTodos.map(todo => `
        <li class="todo-item ${todo.completed ? 'completed' : ''}" data-id="${todo.id}">
            <div class="todo-checkbox ${todo.completed ? 'checked' : ''}"
                 onclick="toggleTodo(${todo.id})">
            </div>
            <span class="todo-text">${escapeHtml(todo.text)}</span>
            <button class="delete-btn" onclick="deleteTodo(${todo.id})">
                [DEL]
            </button>
        </li>
    `).join('');
}

// Update statistics
function updateStats() {
    const totalCount = todos.length;
    const activeCount = todos.filter(t => !t.completed).length;
    const completedCount = todos.filter(t => t.completed).length;

    taskCountEl.textContent = totalCount;
    activeCountEl.textContent = activeCount;

    // Enable/disable clear completed button
    clearCompletedBtn.disabled = completedCount === 0;
}

// LocalStorage functions
function saveTodos() {
    try {
        localStorage.setItem('neon_tasks', JSON.stringify(todos));
    } catch (e) {
        console.error('Failed to save todos:', e);
    }
}

function loadTodos() {
    try {
        const stored = localStorage.getItem('neon_tasks');
        if (stored) {
            todos = JSON.parse(stored);
        }
    } catch (e) {
        console.error('Failed to load todos:', e);
        todos = [];
    }
}

// Utility function to escape HTML
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Add shake animation to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
        20%, 40%, 60%, 80% { transform: translateX(5px); }
    }
`;
document.head.appendChild(style);

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}