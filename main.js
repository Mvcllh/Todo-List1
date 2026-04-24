const input = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const list = document.getElementById('taskList');

function addTask() {
    const text = input.value.trim();

    if (text === '') {
        return;
    }

    const li = document.createElement('li');

    li.innerHTML = `
        <span>${text}</span>
        <button class="delete-btn">Удалить</button>
    `;

    li.addEventListener('click', (e) => {
        if (e.target.tagName !== 'BUTTON') {
            li.classList.toggle('completed');
        }
    });

    const deleteBtn = li.querySelector('.delete-btn');
    deleteBtn.addEventListener('click', () => {
        li.remove();
    });

    list.appendChild(li);
    input.value = '';
}

addBtn.addEventListener('click', addTask);

input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});