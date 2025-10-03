const API = 'https://68de7b3dd7b591b4b78faf4b.mockapi.io/about/project'
const usersTable = document.getElementById('usersTable')

async function getUsers() {
  try {
    const response = await fetch(API);
    const data = await response.json()
    usersTable.innerHTML = " "

    data.forEach(user => {
      const row = document.createElement('tr')
      row.className = "bg-gray-100"
      row.innerHTML = `
        <td class="border-t-[1px] border-t-gray-300 border-b-[1px] border-b-gray-300 px-4 py-3">${user.id}</td>
        <td class="border-t-[1px] border-t-gray-300 border-b-[1px] border-b-gray-300 px-4 py-3">${user.name}</td>
        <td class="border-t-[1px] border-t-gray-300 border-b-[1px] border-b-gray-300 px-4 py-3">${user.lastName}</td>
        <td class="border-t-[1px] border-t-gray-300 border-b-[1px] border-b-gray-300 px-4 py-3">${user.locate}</td>
        <td class="border-t-[1px] border-t-gray-300 border-b-[1px] border-b-gray-300 px-4 py-3">${user.birhday}</td>
        <td class="border-t-[1px] border-t-gray-300 border-b-[1px] border-b-gray-300 px-4 py-3">${user.position}</td>
        <td class="border-t-[1px] border-t-gray-300 border-b-[1px] border-b-gray-300 px-4 py-3">${user.positionType}</td>
        <td class="border-t-[1px] border-t-gray-300 border-b-[1px] border-b-gray-300 px-4 py-3">${user.salary}</td>
        <td class="border-t-[1px] border-t-gray-300 border-b-[1px] border-b-gray-300 px-4 py-3">${user.isMarried}</td>
        <td class="border-t-[1px] border-t-gray-300 border-b-[1px] border-b-gray-300 px-4 py-3">
          <button class="bg-blue-500 text-white px-3 py-1 rounded">Edit</button>
          <button onclick="deleteUser(${user.id})" class="bg-red-500 text-white px-3 py-1 rounded ml-2">Delete</button>
        </td>
      `
      usersTable.appendChild(row)
    });

  } catch (error) {
    console.error('Xatolik', error)
  }
}

async function deleteUser(id) {
  if (confirm("O'chirishni xohlaysizmi ?")) {
    try {
      await fetch(`${API}/${id}`, {
        method: "DELETE"
      })
    } catch (error) {
      console.error("Ma'lumot o'chirilmadi:", error)
    }
    getUsers()
  }
}

getUsers()