const API = 'https://68de7b3dd7b591b4b78faf4b.mockapi.io/about/project'
const usersTable = document.getElementById('usersTable')
const userModal = document.getElementById('userModal')
const userForm = document.getElementById('userForm')
const closeModal = document.getElementById('closeModal')
const addUserBtn = document.getElementById("addUser");


async function getUsers() {
  try {
    const res = await fetch(API)
    const data = await res.json()

    usersTable.innerHTML = ""

    data.forEach(user => {
      const row = document.createElement('tr')
      row.className = `bg-gray-200`
      row.innerHTML = `
        <th class="border-t-[1px] border-t-gray-300 border-b-[1px] border-b-gray-300 px-4 py-3">${user.id}</th>
        <td class="border-t-[1px] border-t-gray-300 border-b-[1px] border-b-gray-300 px-4 py-3">${user.name}</td>
        <td class="border-t-[1px] border-t-gray-300 border-b-[1px] border-b-gray-300 px-4 py-3">${user.lastName}</td>
        <td class="border-t-[1px] border-t-gray-300 border-b-[1px] border-b-gray-300 px-4 py-3">${user.locate}</td>
        <td class="border-t-[1px] border-t-gray-300 border-b-[1px] border-b-gray-300 px-4 py-3">${user.birhday}</td>
        <td class="border-t-[1px] border-t-gray-300 border-b-[1px] border-b-gray-300 px-4 py-3">${user.position}</td>
        <td class="border-t-[1px] border-t-gray-300 border-b-[1px] border-b-gray-300 px-4 py-3">${user.positionType}</td>
        <td class="border-t-[1px] border-t-gray-300 border-b-[1px] border-b-gray-300 px-4 py-3">${user.salary}</td>
        <td class="border-t-[1px] border-t-gray-300 border-b-[1px] border-b-gray-300 px-4 py-3">${user.isMarried ? "Ha" : "Yo'q"}</td>
        <td class="border-t-[1px] border-t-gray-300 border-b-[1px] border-b-gray-300 px-4 py-3">
          <button onclick="editUser(${user.id})" class="bg-blue-500 text-white px-3 py-1 rounded">Edit</button>
          <button onclick="deleteUser(${user.id})" class="bg-red-500 text-white px-3 py-1 rounded ml-2">Delete</button>
        </td>
      `
      usersTable.appendChild(row)
    })
  } catch (err) {
    console.error("Xatolik:", err)
  }
}

closeModal.addEventListener("click", () => {
  userModal.classList.add("hidden")
})

async function editUser(id) {
  const res = await fetch(`${API}/${id}`)
  const user = await res.json()

  document.getElementById("userId").value = user.id
  document.getElementById("name").value = user.name
  document.getElementById("lastName").value = user.lastName
  document.getElementById("locate").value = user.locate
  document.getElementById("birthday").value = user.birhday
  document.getElementById("position").value = user.position
  document.getElementById("positionType").value = user.positionType
  document.getElementById("salary").value = user.salary
  document.getElementById("isMarried").checked = user.isMarried

  userModal.classList.remove("hidden")
}

userForm.addEventListener("submit", async (e) => {
  e.preventDefault()

  const id = document.getElementById("userId").value

  const newUser = {
    name: document.getElementById("name").value,
    lastName: document.getElementById("lastName").value,
    locate: document.getElementById("locate").value,
    birhday: document.getElementById("birthday").value,
    position: document.getElementById("position").value,
    positionType: document.getElementById("positionType").value,
    salary: document.getElementById("salary").value,
    isMarried: document.getElementById("isMarried").checked
  }

  if (id) {
    await fetch(`${API}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newUser)
    })
  } else {
    await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newUser)
    })
  }

  userModal.classList.add("hidden")
  getUsers()
})

async function deleteUser(id) {
  if (confirm("O'chirishni xohlaysizmi?")) {
    await fetch(`${API}/${id}`, { method: "DELETE" })
    getUsers()
  }
}

addUserBtn.addEventListener("click", () => {
  document.getElementById("userId").value = "";
  document.getElementById("name").value = "";
  document.getElementById("lastName").value = "";
  document.getElementById("locate").value = "Samarqand";
  document.getElementById("birthday").value = "";
  document.getElementById("position").value = "React";
  document.getElementById("positionType").value = "junior";
  document.getElementById("salary").value = "";
  document.getElementById("isMarried").checked = false;
  
  userModal.classList.remove("hidden");
});

getUsers()