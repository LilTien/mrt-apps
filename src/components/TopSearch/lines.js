import React, {useState, useEffect} from "react";

import SearchInput from "../SearchInput";
import Button from "../Button";

import axios from 'axios';

import { motion } from "framer-motion";


const LinesTopSearch = ({
    linesValue,
    linesOnChange,
    onSubmit
}) => {

    const [linesRecommended, setLinesRecommended] = useState([]);
    


    return (
        <>
            <div
            className={`w-screen h-fit bg-[#34285c]  rounded-b-[25px] fixed left-0  z-50
                        transition-all duration-500 ease-in-out `}
            >
                <div className="flex flex-col gap-[26px] mt-[47px] mb-[12px]">
                    <div className=" w-[90%] mx-auto ">
                        <SearchInput
                            title={"Lines"}
                            value={linesValue || ""}
                            placeholder={linesValue}
                            onChange={(e) => linesOnChange(e)}
                            suggestions={linesRecommended}/>
                    </div>
                </div>
            </div>
        
        </>
    );
}

export default LinesTopSearch;