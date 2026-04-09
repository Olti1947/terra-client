import React from 'react'
import homeIcon from '../assets/home-icon.svg'
import apartmentIcon from '../assets/apartment-icon.svg'
import storeIcon from '../assets/store-icon.svg'
import locationIcon from '../assets/location-icon.svg'
import EstateTypeCard from './EstateTypeCard.tsx'

function EstateTypes() {
  return (
    <div className='mt-8 mb-8'>
        <h1 className='text-primaryPurple font-bold text-4xl text-center'>Zbuloni Llojet e Pronave</h1>
        <div className='flex flex-wrap justify-center items-center gap-10 mt-8'>
            <EstateTypeCard image={homeIcon} title='Shtëpi' subtitle='22 prona në shitje' />
            <EstateTypeCard image={apartmentIcon} title='Apartamente' subtitle='15 prona në shitje' />
            <EstateTypeCard image={storeIcon} title='Shops' subtitle='8 prona në shitje' />
            <EstateTypeCard image={locationIcon} title='Lokacione' subtitle='5 prona në shitje' />

        </div>
    </div>
  )
}

export default EstateTypes