document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('todo-form');
    const input = document.getElementById('todo-input');
    const taskList = document.getElementById('task-list');
    const progress = document.getElementById('progress');
    const numbers = document.getElementById('numbers');
    
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

    const saveTasks = () => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
        updateStats();
    };

    const updateStats = () => {
        const completedTasks = tasks.filter(t => t.completed).length;
        const totalTasks = tasks.length;
        const percentage = totalTasks === 0 ? 0 : (completedTasks / totalTasks) * 100;
        
        if (progress) progress.style.width = `${percentage}%`;
        if (numbers) numbers.innerText = `${completedTasks} / ${totalTasks}`;
    };

    const renderTasks = (filter = 'all') => {
        taskList.innerHTML = '';
        
        tasks.forEach((task, index) => {
            // Apply filter logic
            if (filter === 'active' && task.completed) return;
            if (filter === 'completed' && !task.completed) return;

            const li = document.createElement('li');
            li.className = `task-item ${task.completed ? 'completed' : ''}`;
            li.innerHTML = `
                <input type="checkbox" ${task.completed ? 'checked' : ''} onchange="toggleTask(${index})">
                <span>${task.text}</span>
                <button class="delete-btn" onclick="deleteTask(${index})">Delete</button>
            `;
            taskList.appendChild(li);
        });
    };

    // Global assignments so the HTML 'onclick' attributes can find them
    window.toggleTask = (index) => {
        tasks[index].completed = !tasks[index].completed;
        saveTasks();
        renderTasks();
    };

    window.deleteTask = (index) => {
        tasks.splice(index, 1);
        saveTasks();
        renderTasks();
    };

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = input.value.trim();
        if (text) {
            tasks.push({ text, completed: false });
            input.value = '';
            saveTasks();
            renderTasks(); // Fixed: Must call render here to show the new task
        }
    });

    // Initial load
    updateStats();
    renderTasks();
});