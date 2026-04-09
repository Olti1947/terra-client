import React, { useState } from 'react'
import SearchEstateDropDown from './SearchEstateDropDown.tsx'

function SearchEstate() {
  const [filters, setFilters] = useState({
    filter1: '',
    filter2: '',
    filter3: '',
    filter4: '',
    filter5: ''
  })

  const handleFilterChange = (filterName: string, value: string) => {
    setFilters(prev => ({
      ...prev,
      [filterName]: value
    }))
  }

  const handleSearch = () => {
    console.log('Search filters:', filters)
    // Send API request with filters here
  }

  return (
    <div className="search-estate flex flex-wrap justify-center items-center gap-4 bg-primaryWhite px-4 py-2 rounded-2xl shadow-xl">
      <div className="search-filters flex flex-wrap">
        <SearchEstateDropDown 
          title="Shitje / Qira"
          options={[]}
          selected={filters.filter1} 
          onSelect={(value) => handleFilterChange('filter1', value)} 
        />
        <SearchEstateDropDown 
          title="Lloji i pronës"
          options={[]}
          selected={filters.filter2} 
          onSelect={(value) => handleFilterChange('filter2', value)} 
        />
        <SearchEstateDropDown 
          title="Lokacioni"
          options={[]}
          selected={filters.filter3} 
          onSelect={(value) => handleFilterChange('filter3', value)} 
        />
        <SearchEstateDropDown 
          title="Sipërfaqja"
          options={[]}
          selected={filters.filter4} 
          onSelect={(value) => handleFilterChange('filter4', value)} 
        />
        <SearchEstateDropDown 
          title="Çmimi"
          options={[]}
          selected={filters.filter5} 
          onSelect={(value) => handleFilterChange('filter5', value)} 
        />
      </div>
      <button className='text-primaryWhite bg-primaryPurple px-10 py-2 rounded-md font-bold shadow-md'>Kërko</button>
    </div>
  )
}

export default SearchEstate