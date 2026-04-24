//  DARK MODE TOGGLE 
const darkModeToggle = document.getElementById('darkModeToggle');
const body = document.body;

if (localStorage.getItem('theme') === 'dark') {
    body.classList.add('dark-mode');
    if (darkModeToggle) darkModeToggle.innerHTML = '<i class="fas fa-sun"></i> Switch to Light Mode';
}

if (darkModeToggle) {
    darkModeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        
        if (body.classList.contains('dark-mode')) {
            localStorage.setItem('theme', 'dark');
            darkModeToggle.innerHTML = '<i class="fas fa-sun"></i> Switch to Light Mode';
        } else {
            localStorage.setItem('theme', 'light');
            darkModeToggle.innerHTML = '<i class="fas fa-moon"></i> Switch to Dark Mode';
        }
    });
}

//  COUNTER 
let count = 0;
const counterValue = document.getElementById('counterValue');
const incrementBtn = document.getElementById('incrementBtn');
const decrementBtn = document.getElementById('decrementBtn');
const resetBtn = document.getElementById('resetBtn');

if (incrementBtn) {
    incrementBtn.addEventListener('click', () => {
        count++;
        counterValue.textContent = count;
    });
}

if (decrementBtn) {
    decrementBtn.addEventListener('click', () => {
        count--;
        counterValue.textContent = count;
    });
}

if (resetBtn) {
    resetBtn.addEventListener('click', () => {
        count = 0;
        counterValue.textContent = count;
    });
}

//  CLICK COUNTER 
let clickCount = 0;
const clickBtn = document.getElementById('clickBtn');
const clickCountSpan = document.getElementById('clickCount');

if (clickBtn) {
    clickBtn.addEventListener('click', () => {
        clickCount++;
        clickCountSpan.textContent = clickCount;
    });
}

//  LIVE TYPING 
const textInput = document.getElementById('textInput');
const liveOutput = document.getElementById('liveOutput');

if (textInput && liveOutput) {
    textInput.addEventListener('input', (e) => {
        liveOutput.textContent = e.target.value || 'Your text will appear here...';
    });
}

//  TODO LIST 
const todoInput = document.getElementById('todoInput');
const addTodoBtn = document.getElementById('addTodoBtn');
const todoList = document.getElementById('todoList');

function addTodo() {
    const taskText = todoInput.value.trim();
    if (taskText === '') return;

    const li = document.createElement('li');
    li.innerHTML = `
        <span>${taskText}</span>
        <button class="delete-btn">Delete</button>
    `;

    li.addEventListener('click', (e) => {
        if (e.target !== li.querySelector('.delete-btn')) {
            li.classList.toggle('completed');
        }
    });

    li.querySelector('.delete-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        li.remove();
    });

    todoList.appendChild(li);
    todoInput.value = '';
}

if (addTodoBtn) {
    addTodoBtn.addEventListener('click', addTodo);
}

if (todoInput) {
    todoInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addTodo();
    });
}

//  EXPLORE BUTTON SCROLL 
const exploreBtn = document.getElementById('exploreBtn');
if (exploreBtn) {
    exploreBtn.addEventListener('click', () => {
        document.querySelector('.interactive-section').scrollIntoView({ behavior: 'smooth' });
    });
}

//  MOBILE MENU TOGGLE 
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('nav ul');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('show');
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!header.contains(e.target) && navMenu.classList.contains('show')) {
            navMenu.classList.remove('show');
        }
    });
}

// Close menu on link click
const navLinks = document.querySelectorAll('nav ul li a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('show');
    });
});

//  CONSOLE LOG 
console.log('🚀 Project 3: Interactive Web Elements Loaded');
console.log('📝 IPO Loop: Input → Process → Output');
console.log('🎯 Event Listeners Active');