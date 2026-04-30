import { useState } from "react"


function Users() {

  const users = JSON.parse(localStorage.getItem('users')) || []
  const [blacklist, setBlacklist] = useState(
    JSON.parse(localStorage.getItem('blacklist')) || []
  )


  function addToBlacklist(user) {
    const updated = [...blacklist, user]
    setBlacklist(updated)
    localStorage.setItem('blacklist', JSON.stringify(updated))
  }



  return (
    <div className="overflow-x-auto">
      {users.length === 0 ? <p className="text-gray-400">No users yet.</p> :
          <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-[#E8E4F3] text-left">
              {Object.keys(users[0])
                .map((key, i) => (
                  <th key={i} className="border border-gray-300 px-3 py-2 font-semibold capitalize">{key}</th>
                ))}
                <th className="border border-gray-300 px-3 py-2 font-semibold capitalize">Blacklist</th>

            </tr>
          </thead>
          <tbody>
            {users.map((user, i) => {
              const isBlacklisted = blacklist.some(b => b.email === user.email)
              return (
                <tr key={i} className="even:bg-gray-50 hover:bg-gray-100">
                  {Object.entries(user)
                    .map(([key, value], j) => (
                      <td key={j} className="border border-gray-300 px-3 py-2">
                        {value}
                      </td>
                    ))
                  }
                <td className="border border-gray-300 px-3 py-2">
                  <button
                    onClick={() => isBlacklisted
                      ? setBlacklist(blacklist.filter(b => b.email !== user.email))
                      : addToBlacklist(user)
                    }
                    className="cursor-pointer px-3 py-1 rounded text-white text-xs transition-colors"
                    style={{background: isBlacklisted ? '#555' : '#9B89C4'}}
                  >
                    {isBlacklisted ? 'Remove' : 'Blacklist'}
                  </button>
                </td>
              </tr>
              )
              
            })}
          </tbody>
        </table>
        }
    </div>
  )
}

export default Users
