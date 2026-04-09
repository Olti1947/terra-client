import React from 'react'

interface EstateTypeCardProps {
    image: string;
    title: string;
    subtitle: string;
}

function EstateTypeCard({image, title, subtitle}: EstateTypeCardProps) {
  return (
    <div className='border border-gray-300 rounded-lg shadow-md p-6 flex items-center gap-4 hover:scale-110 hover:shadow-lg transition duration-300'>
      <div className='flex-shrink-0'>
        <img src={image} alt={title}
        className='w-12 h-12 object-contain hover:scale-110 transition-transform duration-300'
        />
      </div>
      <div className='flex flex-col justify-center'>
        <h3 className='text-lg font-bold'>{title}</h3>
        <p className='text-sm text-gray-600'>{subtitle}</p>
      </div>
    </div>
  )
}

export default EstateTypeCard