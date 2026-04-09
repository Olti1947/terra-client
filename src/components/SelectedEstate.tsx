import React from 'react'
import collageImage from '../assets/imageCollage.png'

function SelectedEstate() {
  return (
    <div className='flex items-center justify-center max-w-6xl mx-auto mt-40'>
        <div className='flex-[2]'>
            <img src={collageImage} alt="Collage of selected estates" className='w-full max-w-lg h-auto object-contain' />
        </div>
        <div className='flex-[2] mt-6 text-left'>
            <h2 className='text-2xl font-bold text-primaryPurple mb-2 '>Prona të Përzgjedhura Për Ju</h2>
            <hr className='border-primaryBlack'></hr>
            <h1 className='text-4xl font-bold text-primaryBlack mt-6'>Gjeni Shtëpinë Tuaj të Re, <br></br> me Çmimet Më të Mira.</h1>
            <p className='mt-8 max-w-lg'>Ne ju ndihmojm të gjeni pronën e duhur duke ju ofruar siguri dhe asistencë në çdo hap. Përzgjedhja jonë përfshin shtëpi dhe apartamente cilësore për çdo nevojë tuajën.</p>
        </div>
    </div>
  )
}

export default SelectedEstate