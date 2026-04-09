import React from 'react'
import logoPurple from "../assets/logo-purple.svg"

function Navbar() {
  return (
    <nav className='bg-primaryWhite text-primaryGray p-4 mt-4 sticky top-0 z-50'>
      <div className='flex justify-between items-center max-w-7xl mx-auto'>
        <div className='flex items-center'>
          <img src={logoPurple} alt='Logo' className='h-14' />
        </div>
        <div className='hidden md:flex gap-6'>
          <button className='hover:text-primaryPurple transition duration-300 font-bold'>Ballina</button>
          <button className='hover:text-primaryPurple transition duration-300 font-bold'>Pronat</button>
          <button className='hover:text-primaryPurple transition duration-300 font-bold'>Rreth Nesh</button>
          <button className='hover:text-primaryPurple transition duration-300 font-bold'>Kontakti</button>
          <button className='text-primaryWhite bg-primaryPurple px-5 py-2 rounded-md font-bold shadow-md'>Kërko Prona</button>
        </div>
        <button className='md:hidden text-primaryBlack'>☰</button>
      </div>
    </nav>
  )
}

export default Navbar