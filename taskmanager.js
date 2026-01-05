document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('taskInput');
    const addButton = document.getElementById('addButton');
    const taskList = document.getElementById('taskList');







    function addTask() {
        const taskText = taskInput.value.trim();

        if (taskText === '') {
            alert('Please enter a task.');
            return;
        }




        const li = document.createElement('li');
        li.textContent = taskText;








        li.addEventListener('click', () => {
            li.classList.toggle('completed');
        });






        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Delete';
        deleteButton.style.marginLeft = '10px';
        deleteButton.style.backgroundColor = '#31124bff';
        deleteButton.style.color = 'white';
        deleteButton.style.border = 'none';
        deleteButton.style.padding = '10px';
        deleteButton.style.borderRadius = '3px';
        deleteButton.addEventListener('click', (e) => {
            e.stopPropagation(); 
            li.remove();
        });

        li.appendChild(deleteButton);
        taskList.appendChild(li);

    
        taskInput.value = '';
        taskInput.focus();
    }


    addButton.addEventListener('click', addTask);

    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTask();
        }
    });


});