console.log('DOM');

const app = document.querySelector('#app');

const header = document.createElement('header');
const title = document.createElement('h1');
title.className = 'title';
title.textContent = 'Список дел';
header.append(title);

const main = document.createElement('main');
main.className = 'main';

const inputContainer = document.createElement('div');
inputContainer.className = 'input-container';

const input = document.createElement('input');
input.type = 'text';
input.id = 'task';
input.placeholder = 'Введите задачу';
input.required = true;

const button = document.createElement('button');
button.id = 'addTask';
button.textContent = 'Добавить'; 

const taskList = document.createElement('ul');
taskList.id = 'taskList';

inputContainer.append(input, button);
main.append(inputContainer, taskList);
app.append(header, main);


button.addEventListener('click', () => {
    const taskText = input.value.trim();
    if (taskText === '') {
        alert('Пожалуйста, введите задачу.');
        return;
    }

    const taskItem = document.createElement('li');
    taskItem.textContent = taskText;
    taskList.appendChild(taskItem);
    input.value = '';
});

taskList.addEventListener('click', (event) => {
    const taskItem = event.target.closest('li');
    if (taskItem) {
        taskItem.remove();
    }
});