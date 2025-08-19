document.getElementById("demo").innerHTML=displayGreetings("Jonah");
function displayGreetings (name){
  return `Welcome, ${name}!`;
}
const form = document.getElementById('todoForm');
const taskList = document.getElementById('taskList');
form.addEventListener('submit', function(event) {
    event.preventDefault();
const task = document.getElementById('task').value;
const expiryDate = document.getElementById('enddate').value;
 // Create a list item
const li = document.createElement('li');
li.textContent = `Task: ${task} — Expiry: ${expiryDate}`;
        // Add delete button
const deleteBtn = document.createElement('button');
deleteBtn.textContent = "❌";
deleteBtn.style.marginLeft = "10px";
deleteBtn.onclick = () => li.remove();

li.appendChild(deleteBtn);

    // Append to list
taskList.appendChild(li);

    // Clear form inputs
form.reset();
});