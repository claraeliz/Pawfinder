import { useState } from "react"


function Blacklist() {
  // const blacklist = JSON.parse(localStorage.getItem('blacklist'))
  const[blacklist, setBlacklist]= useState(JSON.parse(localStorage.getItem('blacklist')) || [])

  function removeFromBlacklist(user) {
    const updatedList = blacklist.filter(item => item.email !== user.email)
    setBlacklist(updatedList)
    localStorage.setItem('blacklist', JSON.stringify(updatedList))
  }
  
  return (
    <div className="overflow-x-auto">
      {blacklist.length === 0 ? <p className="text-gray-400">No blacklisted users.</p> :
          <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-[#E8E4F3] text-left">
              {Object.keys(blacklist[0])
                .map((key, i) => (
                  <th key={i} className="border border-gray-300 px-3 py-2 font-semibold capitalize">{key}</th>
                ))}
                <th className="border border-gray-300 px-3 py-2 font-semibold capitalize">Blacklist</th>
            </tr>
          </thead>
          <tbody>
            {blacklist.map((user, i) => (
              <tr key={i} className="even:bg-gray-50 hover:bg-gray-100">
                {Object.entries(user)
                  .map(([key, value], j) => (
                    <td key={j} className="border border-gray-300 px-3 py-2">
                      {value}
                    </td>
                  ))
                }
                <td className="border border-gray-300 px-3 py-2">
                  <button onClick={() => removeFromBlacklist(user)} className="cursor-pointer px-3 py-1 rounded text-white text-xs bg-[#555] hover:bg-[#333] transition-colors">Remove</button>
                </td>

              </tr>
            ))}
          </tbody>
        </table>
        }
    </div>
  )
}

export default Blacklist
