import { useState,useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import 'bootstrap/dist/css/bootstrap.min.css'
import { supabase } from './supaBaseClient'

import './App.css'

function App() {
  const [pets, setPets] = useState([])

  useEffect(() => {
    fetchPets()
  }, [])

  async function fetchPets() {
    const { data, error } = await supabase
      .from('pets')
      .select('*')

    if (error) {
      console.error('Error fetching pets:', error)
    } else {
      setPets(data)
    }
  }

  return (
    <div className="container py-5">
      <h1 className="text-center mb-4">Ash's Pets Gallery</h1>

      <div className="row">
        {pets.map((pet) => {
          const { name, breed, img_url } = pet

          return (
            <div className="col-md-4 mb-4" key={pet.id}>
              <div className="card h-100">
                <img
                  src={img_url}
                  className="card-img-top"
                  alt={name}
                  style={{ height: '250px', objectFit: 'cover' }}
                />
                <div className="card-body text-center">
                  <h5 className="card-title">{name}</h5>
                  <p className="card-text text-muted">{breed}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default App

