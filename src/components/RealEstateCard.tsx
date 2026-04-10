import React from 'react'
import testImage from '../assets/testImage.png'
import areaIcon from '../assets/area-icon.svg'
import bedIcon from '../assets/bedroom-icon.svg'
import bathIcon from '../assets/bathroom-icon.svg'
import garageIcon from '../assets/garage-icon.svg'

interface RealEstateCardProps {
    image: string;
    title: string;
    location: string;
    bedrooms: number;
    bathrooms: number;
    area: number;
    garage: number;
    price: number;
    type: string;
}

function RealEstateCard({ image, title, location, bedrooms, bathrooms, area, garage, price, type }: RealEstateCardProps) {
  return (
    <div className='max-w-sm h-[475px] flex-col items-center justify-center rounded-lg shadow-2xl overflow-hidden hover:shadow-3xl transition duration-300 ' style={{ boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)' }}>
  <div className="w-full h-56 overflow-hidden">
    <img
      src={image}
      alt={title}
      className="w-full h-full object-cover"
    />
  </div>
        
        <div>
            <div className='px-8'>
                <h1 className='text-2xl font-bold'>{title}</h1>
                <p className='text-primaryGray text-sm'>{location}</p>
            </div>
            <div className='grid grid-cols-2 gap-4 px-8 py-4'>
                <div className={`flex items-center gap-2 ${bedrooms === 0 ? 'opacity-0' : ''}`}>
                    <img src={bedIcon} alt="Bedrooms" className='w-6 h-6' />
                    <span className='text-sm text-primaryGray'>{bedrooms} Dhoma Gjumi</span>
                </div>
                <div className={`flex items-center gap-2 ${bathrooms === 0 ? 'opacity-0' : ''}`}>
                    <img src={bathIcon} alt="Bathrooms" className='w-6 h-6' />
                    <span className='text-sm text-primaryGray'>{bathrooms} Banjo</span>
                </div>
                <div className='flex items-center gap-2'>
                    <img src={areaIcon} alt="Area" className='w-6 h-6' />
                    <span className='text-sm text-primaryGray'>Sipërfaqe {area} m²</span>
                </div>
                <div className={`flex items-center gap-2 ${garage === 0 ? 'opacity-0' : ''}`}>
                    <img src={garageIcon} alt="Parking" className='w-6 h-6' />
                    <span className='text-sm text-primaryGray'>{garage} Garazh</span>
                </div>
            </div>
            <hr className='border-primaryBlack w-[90%] align-center mx-auto'></hr>
            <div className='flex justify-between px-4 items-center mt-4 mb-2'>
                <p className='text-xl font-bold text-primaryBlack'>350,000€ {type === 'QIRA' ? 'në muaj' : ''}</p>
                <button className='text-primaryWhite bg-primaryPurple px-4 py-1 font-weight-600 rounded-md shadow-md hover:scale-105 transition duration-300'>Shiko Pronën</button>
            </div>
        </div>
    </div>
  )
}

export default RealEstateCard