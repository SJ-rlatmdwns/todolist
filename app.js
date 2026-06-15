function addTodo() {
  const input = document.getElementById('todoInput');
  const text = input.value.trim();
  if (!text) return;

  const li = document.createElement('li');

  const span = document.createElement('span');
  span.textContent = text;
  span.onclick = function () {
    li.classList.toggle('done');
  };

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = '✕';
  deleteBtn.className = 'delete-btn';
  deleteBtn.onclick = function () {
    li.remove();
  };

  li.appendChild(span);
  li.appendChild(deleteBtn);
  document.getElementById('todoList').appendChild(li);

  input.value = '';
  input.focus();
}

document.getElementById('todoInput').addEventListener('keydown', function (e) {
  if (e.key === 'Enter') addTodo();
});
