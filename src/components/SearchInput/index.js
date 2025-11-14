import React, { useState } from 'react';
import Image from 'next/image';

import SearchIcon from '@/images/icon/search-icon.png'

function SearchInput({
  placeholder,
  onChange,
  value,
  suggestions = "",   // new prop for autofill list
  title,
  isSearchIcon = false,
  searchIconOnclick
}) {
  const [showSuggestions, setShowSuggestions] = useState(false);

  return (
    <div className="relative w-full ">
        <div className='mb-[7px]'>
            <h3>
                {title}
            </h3>
        </div>
        <div className='h-[54px]'>

            <input
                value={value}
                type='text'
                onChange={(e) => {
                  onChange(e);
                  setShowSuggestions(e.target.value.trim() !== "");
                }}
                onBlur={() => setTimeout(() => setShowSuggestions(false), 150)} 
                onFocus={() => setShowSuggestions(true)}
                className="bg-transparent w-full h-full rounded-[25px] p-[10px] border border-neutral-300 text-[14px]"
                placeholder={placeholder}
            />

            {isSearchIcon &&
              <div className="pointer-events-none absolute right-[2px] top-[24.5px] h-[52.4px] w-[130px] bg-gradient-to-l from-[#34285c] via-[#34285c]/80 to-transparent rounded-r-[25px]" />
            }
            {isSearchIcon && 
              <div className="absolute right-[10px] top-[50px] -translate-y-1/2">
                <div className='relative w-[40px] h-[40px] bg-[#695aad] rounded-full flex justify-center items-center'
                  onClick={() => searchIconOnclick()}>
                  <Image
                    src={SearchIcon}
                    alt='search-icon'
                    className='w-[22px] h-[22px]'/>
                </div>
              </div>
            }     
        </div>

      {/* Suggestions dropdown */}
      {showSuggestions && suggestions.length > 0 && (
        <ul className="absolute z-10 bg-[#d5d5d5] border-neutral-300 rounded-lg mt-1 w-full shadow-md max-h-48 overflow-y-auto">
          {suggestions.map((item, idx) => (
            <li
              key={idx}
              className="p-2 hover:bg-gray-100 rounded-lg border-none cursor-pointer text-black"
              onMouseDown={() => {
                const syntheticEvent = {
                    target: { value: item }
                };
                onChange(syntheticEvent);
                setShowSuggestions(false);
              }}
            >
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default SearchInput;
