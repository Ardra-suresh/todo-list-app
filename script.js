// Wait for the DOM to be fully loaded before running the script
document.addEventListener('DOMContentLoaded', () => {

    // Get the necessary elements from the DOM
    const taskInput = document.getElementById('taskInput');
    const addButton = document.getElementById('addButton');
    const taskList = document.getElementById('taskList');

    // Function to add a new task
    function addTask() {
        // Get the text from the input field and remove extra whitespace
        const taskText = taskInput.value.trim();

        // If the input is empty, don't add the task
        if (taskText === "") {
            alert("Please enter a task.");
            return;
        }

        // 1. Create the list item (li)
        const li = document.createElement('li');

        // 2. Create the checkbox
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';

        // 3. Create the span to hold the task text
        const span = document.createElement('span');
        span.textContent = taskText;

        // 4. Create the delete button
        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Delete';
        deleteButton.className = 'delete-btn';

        // Add an event listener to the delete button
        deleteButton.addEventListener('click', () => {
            taskList.removeChild(li);
        });

        // 5. Assemble the list item
        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(deleteButton);

        // 6. Add the new list item to the task list
        taskList.appendChild(li);

        // 7. Clear the input field
        taskInput.value = '';
    }

    // Add task when the "Add" button is clicked
    addButton.addEventListener('click', addTask);

    // Add task when the "Enter" key is pressed in the input field
    taskInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            addTask();
        }
    });

});
