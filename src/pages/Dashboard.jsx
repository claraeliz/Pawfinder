import usePets from "../hooks/usePets"
import { usePet } from "../context/PetContext"
import { useAdopt } from "../context/AdoptionContext"
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'

function Dashboard() {

  const { pets } = usePets()
  const { pets: adminPets } = usePet()
  const { adoptions } = useAdopt()

  const recentAdoption = adoptions.filter(a => {
    const adoptionDate = new Date(a.date)
    const thirtyDaysAgo = new Date()
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() -30)
    return adoptionDate >= thirtyDaysAgo
  })

  const recentAdded = adminPets.filter(p => {
    const dateAdded = new Date(p.dateAdded)
    const thirtyDaysAgo = new Date()
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() -30)
    return dateAdded >= thirtyDaysAgo
  })

  const normalizedAdminPets = adminPets.map(p => ({
    id: p.id,
    image: p.image,
    name: p.name,
    gender: p.gender,
    species: p.species,
    breed: p.breed,
    age: p.age,
    walksPerDay: p.walksPerDay,
    condition: p.condition,
    likes: p.likes,
    dislikes: p.dislikes,
    extra: p.extra,
    isAdminPet: true
  }))

  const allPets = [...pets, ...normalizedAdminPets]

  const availablePets = allPets.filter(pet =>
    !adoptions.some(a => a.name === pet.name)
  )

  const lastTenAvailable = availablePets.slice(-7)

  const grouped = adoptions.reduce((acc, a) => {
    const month = new Date(a.date).toLocaleString('default', { month: 'short' })
    acc[month] = (acc[month] || 0) + 1
    return acc
  }, {})

  const chartData = Object.entries(grouped).map(([month, count]) => ({ month, adoptions: count }))


  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-white rounded-xl shadow p-4 overflow-auto">
        <div className="font-semibold mb-4 text-[#1a1a1a]">Recent Adoptions</div>
        {recentAdoption.length === 0 ? <p>No adoptions yet.</p> : 
          <table className="w-full text-sm border-collapse overflow-auto">
          <thead>
            <tr className="bg-[#E8E4F3] text-left">
              {Object.keys(recentAdoption[0])
                .filter(key => !['walksPerDay', 'likes', 'dislikes', 'extra'].includes(key))
                .map((key, i) => (
                  <th key={i} className="border border-gray-300 px-3 py-2 font-semibold capitalize">{key}</th>
                ))}
            </tr>
          </thead>
          <tbody>
            {recentAdoption.map((adoption, i) => (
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
        }
         
      </div>
      <div className="bg-white rounded-xl shadow p-4 overflow-auto">
        <div className="font-semibold mb-4 text-[#1a1a1a]">Recently Added Pets</div>
        
          {recentAdded.length === 0 ? <p>No added pets yet.</p> : 
          <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-[#E8E4F3] text-left">
              {Object.keys(recentAdded[0])
                .filter(key => !['walksPerDay', 'likes', 'dislikes', 'extra', 'isAdminPet'].includes(key))
                .map((key, i) => (
                  <th key={i} className="border border-gray-300 px-3 py-2 font-semibold capitalize">{key}</th>
                ))}
            </tr>
          </thead>
          <tbody>
            {recentAdded.map((adoption, i) => (
              <tr key={i} className="even:bg-gray-50 hover:bg-gray-100">
                {Object.entries(adoption)
                  .filter(([key]) => !['walksPerDay', 'likes', 'dislikes', 'extra', 'isAdminPet'].includes(key))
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
        }
      </div>
      <div className="bg-white rounded-xl shadow p-4">
        <div className="font-semibold mb-4">Adoptions by Month</div>
        {chartData.length === 0 ? <p className="text-gray-500">No data yet.</p> :
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={chartData}>
              <XAxis dataKey="month" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="adoptions" fill="#9B89C4" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        }
      </div>
      <div className="bg-white rounded-xl shadow p-4 overflow-auto">
          <div className="font-semibold mb-4 text-[#1a1a1a]">Available Pets</div>
              {lastTenAvailable.length === 0 ? <p>No added pets yet.</p> : 
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="bg-[#E8E4F3] text-left">
                      {Object.keys(availablePets[0])
                        .filter(key => !['walksPerDay', 'likes', 'dislikes', 'extra', 'dateAdded'].includes(key))
                        .map((key, i) => (
                          <th key={i} className="border border-gray-300 px-3 py-2 font-semibold capitalize">{key}</th>
                        ))}
                    </tr>
                  </thead>
                  <tbody>
                    {lastTenAvailable.map((adoption, i) => (
                      <tr key={i} className="even:bg-gray-50 hover:bg-gray-100">
                        {Object.entries(adoption)
                          .filter(([key]) => !['walksPerDay', 'likes', 'dislikes', 'extra', 'dateAdded'].includes(key))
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
            }
        </div>
    </div>
  )
}

export default Dashboard
