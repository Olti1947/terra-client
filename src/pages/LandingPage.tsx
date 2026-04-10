import React from 'react'
import landingImage from '../assets/landing-image.png';
import SearchEstate from '../components/SearchEstate.tsx';
import EstateTypes from '../components/EstateTypes.tsx';
import SelectedEstate from '../components/SelectedEstate.tsx';
import RealEstateCard from '../components/RealEstateCard.tsx';
import testImage from '../assets/testImage.png'
import PopularEstate from '../components/PopularEstate.tsx';

function LandingPage() {
  return (
    <>
    <div className="flex items-center justify-center min-h-screen bg-white p-10 rounded-lg">
    <div className="relative w-full h-screen bg-cover bg-center bg-no-repeat rounded-lg" style={{ backgroundImage: `url(${landingImage})` }}>
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40 rounded-lg"></div>
      
      {/* Content */}
      <div className="relative flex flex-col items-center justify-center h-full px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white text-center mb-4 md:mb-6">
          Zgjidh Hapësirën <br></br> që Të Përket
        </h1>
        <p className="text-lg sm:text-xl lg:text-2xl text-primaryGold text-center mb-8 md:mb-10 max-w-2xl">
            Të shoqërojm në çdo hap drejt zgjedhjes së duhur,<br></br>duke të ofruar siguri dhe përkushtim.
        </p>

        <SearchEstate />

      </div>
    </div>
    </div>
    <EstateTypes />
    <SelectedEstate />
   <PopularEstate />
    </>
  )
}

export default LandingPage