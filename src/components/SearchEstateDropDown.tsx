import React, { useState } from 'react'

interface SearchEstateProps {
  title: string;
  options: string[];
  onSelect: (option: string) => void;
  selected: string;
}

function SearchEstate({title, options, onSelect, selected}: SearchEstateProps) {

  return (
    <div className="p-4">
      <select
        value={selected}
        onChange={(e) => onSelect(e.target.value)}
        className="w-full text-primaryGray px-4 py-2 rounded-lg shadow-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primaryPurple"
      >
        <option className= "text-primaryGray font-bold" value="">{title}</option>
        {options.map((option, index) => (
          <option key={index} value={option}>{option}</option>
        ))}
      </select>
    </div>
  )
}

export default SearchEstate