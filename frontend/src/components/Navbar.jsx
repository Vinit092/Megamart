import React from 'react'
import menu from '../assets/menu.svg'
import signIn from '../assets/signIn.svg'
import search from '../assets/search.svg'
import cart from '../assets/cart.svg'
import navigationMenu from '../assets/navigationMenu.svg'

const Navbar = () => {
  return (
    <div className="h-20 bg-white flex justify-between items-center px-4 sm:px-6 md:px-20">

      
      <div className="flex items-center gap-3">
        <img src={menu} className="w-7" />

       
        <p className="hidden md:block text-sky-600 text-4xl font-medium">
          MegaMart
        </p>
      </div>

    
      <div className="flex items-center gap-4 md:gap-7">

    
        <div className="hidden md:flex relative">
          <img src={search} className="w-6 absolute left-2 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            placeholder="Search essentials, groceries and more"
            className="bg-sky-100 h-10 text-gray-900 w-[500px] rounded-xl pl-10 pr-10"
          />
          <img src={navigationMenu} className="w-6 absolute right-3 top-1/2 -translate-y-1/2" />
        </div>

  
        <img src={search} className="w-6 md:hidden" />

        <div className="flex items-center gap-2 border-r pr-3 border-gray-400">
          <img src={signIn} className="w-6" />
          <p className="hidden md:block text-gray-800 text-md font-medium">
            Sign Up / Sign In
          </p>
        </div>

        
        <div className="flex items-center gap-2">
          <img src={cart} className="w-6" />
          <p className="hidden md:block text-md text-gray-900 font-medium">
            Cart
          </p>
        </div>

      </div>
    </div>
  )
}

export default Navbar
