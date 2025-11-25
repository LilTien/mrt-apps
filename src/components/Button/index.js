import React from 'react'

function Button({
  text, 
  onClick,
  disabled,
  notFilled = false}) {
  return (
    <>
        <button 
            onClick={onClick}
            className={`w-full h-full ${notFilled ? 'bg-transparent border-2 border-[#695aad]' : 'disabled:bg-gray-500 bg-[#695aad]'} text-[#d5d5d5] rounded-3xl py-[17px] `}
            disabled={disabled}
        >
            {text}
        </button>
    </>
  )
}

export default Button