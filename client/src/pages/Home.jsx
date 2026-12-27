import React from 'react'

export const Home = () => {
    console.log('API URLs', import.meta.env.VITE_API_URL)
  return (
    <div>
        <h1>Smart Bazaar</h1>
        <p>Local grocery marketplace</p>
        <div id="api-status">
            Checking API…
        </div>
    </div>
  )
}
