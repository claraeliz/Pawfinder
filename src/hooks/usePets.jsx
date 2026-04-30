import { useState, useEffect } from 'react'

const mockDetails = [
  { name: 'Buddy',   gender: 'male',   species: 'dog', breed: 'Kelpie',           age: 2, walksPerDay: 2, condition: 'healthy', likes: 'fetch, cuddles',       dislikes: 'loud noises',  extra: 'great with kids' },
  { name: 'Max',     gender: 'male',   species: 'dog', breed: 'Basset Hound',     age: 4, walksPerDay: 1, condition: 'healthy', likes: 'napping, slow walks',  dislikes: 'cats',         extra: 'very calm' },
  { name: 'Luna',    gender: 'female', species: 'dog', breed: 'Segugio Italiano', age: 3, walksPerDay: 2, condition: 'healthy', likes: 'running, playing',     dislikes: 'strangers',    extra: 'needs socialization' },
  { name: 'Rocky',   gender: 'male',   species: 'dog', breed: 'Leonberg',         age: 5, walksPerDay: 3, condition: 'healthy', likes: 'swimming, hiking',     dislikes: 'small spaces', extra: 'needs big yard' },
  { name: 'Bella',   gender: 'female', species: 'dog', breed: 'Poodle',           age: 1, walksPerDay: 2, condition: 'healthy', likes: 'toys, people',         dislikes: 'rain',         extra: 'hypoallergenic' },
  { name: 'Charlie', gender: 'male',   species: 'dog', breed: 'Beagle',           age: 3, walksPerDay: 2, condition: 'healthy', likes: 'sniffing, exploring',  dislikes: 'being alone',  extra: 'very social' },
  { name: 'Milo',    gender: 'male',   species: 'dog', breed: 'Pomeranian',       age: 2, walksPerDay: 1, condition: 'healthy', likes: 'lap sitting, treats',  dislikes: 'big dogs',     extra: 'apartment friendly' },
  { name: 'Daisy',   gender: 'female', species: 'dog', breed: 'Labrador',         age: 4, walksPerDay: 3, condition: 'healthy', likes: 'water, balls',         dislikes: 'thunder',      extra: 'trained, obedient' },
  { name: 'Zeus',    gender: 'male',   species: 'dog', breed: 'Husky',            age: 2, walksPerDay: 3, condition: 'healthy', likes: 'running, cold weather',dislikes: 'heat',         extra: 'high energy' },
  { name: 'Coco',    gender: 'female', species: 'dog', breed: 'Chihuahua',        age: 6, walksPerDay: 1, condition: 'healthy', likes: 'blankets, warmth',     dislikes: 'cold',         extra: 'very loyal' },
  { name: 'Lola',    gender: 'female', species: 'dog', breed: 'Golden Retriever', age: 3, walksPerDay: 2, condition: 'healthy', likes: 'everyone, playtime',   dislikes: 'nothing much', extra: 'perfect family dog' },
  { name: 'Toby',    gender: 'male',   species: 'dog', breed: 'Boxer',            age: 4, walksPerDay: 2, condition: 'healthy', likes: 'playing, jumping',     dislikes: 'boredom',      extra: 'needs active owner' },
  { name: 'Nala',    gender: 'female', species: 'dog', breed: 'Shiba Inu',        age: 2, walksPerDay: 2, condition: 'healthy', likes: 'independence, walks',  dislikes: 'strangers',    extra: 'cat-like personality' },
  { name: 'Duke',    gender: 'male',   species: 'dog', breed: 'Great Dane',       age: 3, walksPerDay: 2, condition: 'healthy', likes: 'couch, cuddles',       dislikes: 'stairs',       extra: 'gentle giant' },
  { name: 'Ruby',    gender: 'female', species: 'dog', breed: 'Dachshund',        age: 5, walksPerDay: 1, condition: 'sick',    likes: 'tunnels, digging',     dislikes: 'jumping down', extra: 'needs back care' },
  { name: 'Archie',  gender: 'male',   species: 'dog', breed: 'Corgi',            age: 2, walksPerDay: 2, condition: 'healthy', likes: 'herding, running',     dislikes: 'being ignored', extra: 'very smart' },
  { name: 'Rosie',   gender: 'female', species: 'dog', breed: 'Maltese',          age: 7, walksPerDay: 1, condition: 'healthy', likes: 'grooming, cuddles',    dislikes: 'rough play',   extra: 'senior, very gentle' },
  { name: 'Bear',    gender: 'male',   species: 'dog', breed: 'Samoyed',          age: 1, walksPerDay: 3, condition: 'healthy', likes: 'snow, people',         dislikes: 'heat',         extra: 'fluffy and friendly' },
  { name: 'Penny',   gender: 'female', species: 'dog', breed: 'Cocker Spaniel',   age: 4, walksPerDay: 2, condition: 'healthy', likes: 'fetch, water',         dislikes: 'loud music',   extra: 'loves children' },
  { name: 'Oscar',   gender: 'male',   species: 'dog', breed: 'Border Collie',    age: 3, walksPerDay: 3, condition: 'healthy', likes: 'agility, challenges',  dislikes: 'laziness',     extra: 'extremely intelligent' },
]

function usePets() {
  const [pets, setPets] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    fetch('https://dog.ceo/api/breeds/image/random/20')
      .then(res => res.json())
      .then(data => {
        const combined = data.message.map((imageUrl, index) => ({
          id: index,
          image: imageUrl,
          ...mockDetails[index]
        }))
        setPets(combined)
        setLoading(false)
      })
      .catch(() => setError(true))
  }, [])

  return { pets, loading, error }
}

export default usePets
