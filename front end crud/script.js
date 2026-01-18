const API_URL = "http://localhost:3000/users";

const form = document.getElementById('dataForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const tableBody = document.getElementById('tableBody');

async function fetchUsers() {
  const res = await fetch(API_URL);
  const users = await res.json();
  tableBody.innerHTML = '';
  users.forEach(user => renderRow(user));
}

function renderRow(user) {
  const row = document.createElement('tr');
  row.innerHTML = `
    <td contenteditable="true">${user.name}</td>
    <td contenteditable="true">${user.email}</td>
    <td>
      <button class="edit">Update</button>
      <button class="delete">Delete</button>
    </td>
  `;

  row.querySelector('.edit').onclick = async () => {
    const updatedUser = {
      name: row.cells[0].innerText,
      email: row.cells[1].innerText
    };
    await fetch(`${API_URL}/${user.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedUser)
    });
    alert('✅ Updated successfully!');
    fetchUsers();
  };

  row.querySelector('.delete').onclick = async () => {
    if (confirm('Are you sure you want to delete?')) {
      await fetch(`${API_URL}/${user.id}`, { method: 'DELETE' });
      fetchUsers();
    }
  };

  tableBody.appendChild(row);
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const newUser = { name: nameInput.value, email: emailInput.value };
  await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(newUser)
  });
  form.reset();
  fetchUsers();
});

fetchUsers();
