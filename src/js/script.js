const API = 'https://68de7b3dd7b591b4b78faf4b.mockapi.io/about/project'
const usersTable = document.getElementById('usersTable')

async function getUsers() {
  try {
    const response = await fetch(API);
    const data = await response.json()

    data.forEach(user => {
      const users = document.createElement('div')
      users.innerHTML = `
      <div class="flex flex-row mt-3 bg-gray-200 h-[60px] border border-r-0 border-l-0 border-t-gray-300 border-b-gray-300 items-center justify-between px-1">
        <h3 class="text-[15px] font-[500]">${user.id}</h3>
        <p class="text-[15px]">${user.name}</p>
        <p class="text-[15px]">${user.lastName}</p>
        <p class="text-[15px]">${user.locate}</p>
        <p class="text-[15px]">${user.birthday}</p>
        <p class="text-[15px]">${user.position}</p>
        <p class="text-[15px]">${user.positionType}</p>
        <p class="text-[15px]">${user.salary}$</p>
        <p class="text-[15px]">${user.isMarried}</p>
        <div class="flex gap-1">
          <button class="w-[50px] h-[35px] cursor-pointer bg-blue-500 text-white rounded">Edit</button>
          <button class="w-[70px] h-[35px] cursor-pointer bg-red-600 text-white rounded">Delete</button>
        </div>
      </div>
      `
      usersTable.appendChild(users)

    });

  } catch (error) {
    console.error('Xatolik', error)
  }
}

getUsers()