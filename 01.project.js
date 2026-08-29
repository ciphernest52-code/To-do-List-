//To do list 
const inputField = document.querySelector('#task-input');
const addbtn = document.querySelector('#add-btn');
const list = document.querySelector('#todo-list');

let tasksArray = [];

addbtn.addEventListener('click', function () {
    console.log("Button clicked");   // ← added for testing

    const text = inputField.value.trim();

    if (text == "") {
        alert("Input the daily task");
    }
    else if (tasksArray.length >= 5) {
        alert("You can only add up to 5 tasks");
    }
    else {
        let found = false;

        for (let i = 0; i < tasksArray.length; i++) {
            if (tasksArray[i].text == text) {
                found = true;
            }
        }

        if (found) {
            alert("Task already exists");
        } else {
            const task = { text: text, id: Date.now() };
            console.log(tasksArray);   // ← added for testing
            tasksArray.push(task);

            const li = document.createElement('li');
            li.textContent = task.text;

            const editBtn = document.createElement('button');
            editBtn.textContent = "Edit";

            const deleteBtn = document.createElement('button');
            deleteBtn.textContent = "Delete";

            deleteBtn.addEventListener('click', function () {
                tasksArray = tasksArray.filter(function (t) {
                    return t.id !== task.id;
                });
                li.remove();
            });

            editBtn.addEventListener('click', function () {
                const newText = prompt("Edit task:", task.text);
                if (newText !== null && newText.trim() !== "") {
                    task.text = newText.trim();
                    li.textContent = task.text;
                    li.appendChild(editBtn);
                    li.appendChild(deleteBtn);
                }
            });

            li.appendChild(editBtn);
            li.appendChild(deleteBtn);
            list.appendChild(li);

            inputField.value = "";
        }
    }
});