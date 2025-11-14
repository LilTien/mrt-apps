import React, {useState, useEffect} from "react";

import SearchInput from "../SearchInput";
import Button from "../Button";

import axios from 'axios';

import { motion } from "framer-motion";


const TopSearch = ({
    originValue,
    destinationValue,
    isYourLocation = false,
    originOnchange,
    destinationOnchange,
    onSubmit,
    isExpand = false,
    setIsExpand
}) => {

    const [originRecommended, setOriginRecommended] = useState([]);
    const [destinationRecommended, setDestinationRecommended] = useState([]);

    const getLocation = async (location) => {
      if (!location) {
        return [];
      } 
      try {
        const response = await axios.get(`/Api/placecomplete?query=${location}`);
        console.log("response : ", response)
        
        if (response?.data?.predictions?.length > 0) {
          const predictions = response?.data?.predictions;
          const descriptions = predictions.map((item) => item.description);
          console.log("descriptions : ", descriptions);
          return descriptions;
        } else {
          const fallback = await axios.get(`/Api/searchlocation?query=${location}`);
          const description = fallback?.data?.candidates[0]?.name;
          return [description];
        }
      } catch (e) {
        console.error(e);
        return [];
      }
    }

    // Origin search effect
    useEffect(() => {
      const handler = setTimeout(async () => {
        if (originValue.trim() !== "") {
          const suggestions = await getLocation(originValue);
          setOriginRecommended(suggestions);
        } else {
          setOriginRecommended([]);
        }
      }, 500);

      return () => clearTimeout(handler);
    }, [originValue]);

    // Destination search effect
    useEffect(() => {
      const handler = setTimeout(async () => {
        if (destinationValue.trim() !== "") {
          const suggestions = await getLocation(destinationValue);
          setDestinationRecommended(suggestions);
        } else {
          setDestinationRecommended([]);
        }
      }, 500);

      return () => clearTimeout(handler);
    }, [destinationValue]);
    return (
        <>
            <div
            className={`w-screen h-fit bg-[#34285c]  rounded-b-[25px] fixed left-0  z-50
                        transition-all duration-500 ease-in-out 
                        ${isExpand ? "top-0" : "-top-[130px]"}`}
            >
                <div className="flex flex-col gap-[26px] mt-[47px] mb-[12px]">
                    <div className=" w-[90%] mx-auto ">
                        <SearchInput
                            title={"Origin"}
                            value={isYourLocation ? "Your Location" : originValue}
                            placeholder={originValue}
                            onChange={(e) => originOnchange(e)}
                            suggestions={originRecommended}/>
                    </div>
                    <div className=" w-[90%] mx-auto">
                        <SearchInput
                            title={"Destination"}
                            value={destinationValue || ""}
                            placeholder={destinationValue}
                            onChange={(e) => destinationOnchange(e)}
                            suggestions={destinationRecommended}
                            isSearchIcon={true}
                            searchIconOnclick={onSubmit}/>
                    </div>
                    <motion.div
                        animate={{ opacity: isExpand ? 1 : 0, height: isExpand ? "auto" : 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="w-[90%] mx-auto overflow-hidden"
                        >
                        <Button text="Find" onClick={onSubmit} />
                    </motion.div>
                    <div className="w-[204px] h-[4px] bg-[#d5d5d5] mx-auto rounded-[25px] cursor-pointer"
                        onClick={() => setIsExpand(!isExpand)}>

                    </div>
                </div>
            </div>
        
        </>
    );
}

export default TopSearch;