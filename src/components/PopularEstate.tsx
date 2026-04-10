import React, { useRef, useEffect, useState } from 'react'
import RealEstateCard from './RealEstateCard.tsx'
import testImage from '../assets/testImage.png'

function PopularEstate() {
  const estates = [
    { id: 1, title: 'Estate 1', location: 'Location 1', bedrooms: 3, bathrooms: 2, area: 120, garage: 1, price: 350000, type: 'SHITJE' },
    { id: 2, title: 'Estate 2', location: 'Location 2', bedrooms: 4, bathrooms: 3, area: 150, garage: 2, price: 450000, type: 'SHITJE' },
    { id: 3, title: 'Estate 3', location: 'Location 3', bedrooms: 2, bathrooms: 1, area: 100, garage: 1, price: 250000, type: 'SHITJE' },
    { id: 4, title: 'Estate 4', location: 'Location 4', bedrooms: 5, bathrooms: 4, area: 200, garage: 3, price: 550000, type: 'SHITJE' },
    { id: 5, title: 'Estate 5', location: 'Location 5', bedrooms: 3, bathrooms: 2, area: 130, garage: 1, price: 380000, type: 'SHITJE' },
  ]

  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [startX, setStartX] = useState(0)
  const [scrollLeft, setScrollLeft] = useState(0)
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const scrollContainer = scrollContainerRef.current
    if (!scrollContainer) return

    const handleMouseDown = (e: MouseEvent) => {
      setIsDragging(true)
      setStartX(e.pageX - scrollContainer.offsetLeft)
      setScrollLeft(scrollContainer.scrollLeft)
    }

    const handleMouseLeave = () => {
      setIsDragging(false)
    }

    const handleMouseUp = () => {
      setIsDragging(false)
    }

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return
      e.preventDefault()
      const x = e.pageX - scrollContainer.offsetLeft
      const walk = (x - startX) * 1
      scrollContainer.scrollLeft = scrollLeft - walk
    }

    scrollContainer.addEventListener('mousedown', handleMouseDown)
    scrollContainer.addEventListener('mouseleave', handleMouseLeave)
    scrollContainer.addEventListener('mouseup', handleMouseUp)
    scrollContainer.addEventListener('mousemove', handleMouseMove)

    return () => {
      scrollContainer.removeEventListener('mousedown', handleMouseDown)
      scrollContainer.removeEventListener('mouseleave', handleMouseLeave)
      scrollContainer.removeEventListener('mouseup', handleMouseUp)
      scrollContainer.removeEventListener('mousemove', handleMouseMove)
    }
  }, [isDragging, startX, scrollLeft])

  return (
    <div className='mt-20'>
        <h1 className='text-primaryPurple font-bold text-4xl text-center mb-10'>Më të Shikuarat</h1>
    <div ref={scrollContainerRef} className="overflow-x-auto px-20 py-5 pb-4 scroll-smooth" style={{ width: '100%' }}>
      <div className="flex" style={{ width: 'max-content' }}>
        {estates.map((estate) => (
          <div key={estate.id} style={{ width: 'calc(25% - 12px)', minWidth: 'calc(25% - 12px)' }}>
            <RealEstateCard 
              title={estate.title}
              location={estate.location}
              bedrooms={estate.bedrooms}
              bathrooms={estate.bathrooms}
              area={estate.area}
              garage={estate.garage}
              price={estate.price}
              type={estate.type}
              image={testImage}
            />
          </div>
        ))}
      </div>
    </div>
    </div>
  )
}

export default PopularEstate