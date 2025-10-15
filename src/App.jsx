import React from 'react'
import Navbar from './components/Navbar'
import Search from './components/Search'

const App = () => {
  return (
    <div
      style={{
        backgroundImage:
          "url('https://static.vecteezy.com/system/resources/previews/060/795/355/non_2x/light-blue-color-two-tone-pastel-soft-for-background-simple-blue-pastel-in-top-view-minimalism-flat-soft-color-for-banner-background-vector.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}>
      <Navbar/>
      <Search/>
    </div>
  )
}

export default App
