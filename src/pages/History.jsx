import { useAdopt } from "../context/AdoptionContext"

function History() {

  const{adoptions} = useAdopt()

  if (adoptions.length === 0) return <p className="p-6 text-gray-500">No adoptions yet.</p>

  return (
    <div className="p-6 overflow-x-auto">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="bg-[#E8E4F3] text-left">
            {Object.keys(adoptions[0])
              .filter(key => !['walksPerDay', 'likes', 'dislikes', 'extra'].includes(key))
              .map((key, i) => (
                <th key={i} className="border border-gray-300 px-3 py-2 font-semibold capitalize">{key}</th>
              ))}
          </tr>
        </thead>
        <tbody>
          {adoptions.map((adoption, i) => (
            <tr key={i} className="even:bg-gray-50 hover:bg-gray-100">
              {Object.entries(adoption)
                .filter(([key]) => !['walksPerDay', 'likes', 'dislikes', 'extra'].includes(key))
                .map(([key, value], j) => (
                  <td key={j} className="border border-gray-300 px-3 py-2">
                    {key === 'image' ? <img src={value} className="w-16 h-16 object-cover rounded" /> : value}
                  </td>
                ))
              }
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default History
