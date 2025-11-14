import React from "react";
import SwapIcon from '../../images/icon/swap.png';
import Image from "next/image";


const SwapButton = ({
    onClick
}) => {



    return (
        <>  
            <div className="rounded-full bg-[#695aad] w-[30px] h-[30px] flex justify-center items-center" onClick={onClick}>
              <Image 
                src={SwapIcon}
                width={24}
                alt="swap-icon"/>
            </div>
        </>
    )
}
export default SwapButton;