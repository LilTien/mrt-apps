"use client"

import Image from "next/image";
import React, {useState, useEffect} from 'react';
import styles from "./page.module.css";
import SearchInput from "@/components/SearchInput";
import Button from "@/components/Button";
import TransferArrom from '../images/logo/arrows.png';
import { useRouter } from "next/navigation"

// import SwapIcon from '../images/icon/swap.png';
import SwapButton from "@/components/Button/swapButton";


import axios from 'axios';

import CompanyLogo from '../images/logo/main-logo-rmbg.png';
import Layout from "@/components/Layout";

export default function Home() {
  const router = useRouter();
  const [originValue, setOriginValue] = useState("");
  const [destinationValue, setDestinationValue] = useState("");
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

  const searchOriginOnChange = (e) => {
    setOriginValue(e.target.value);
  };

  const searchDestinationChange = (e) => {
    setDestinationValue(e.target.value);
  };

  const findButtonClick = () => {
    const url = `/Detail?destination=${destinationValue}&origin=${originValue}`;
    router.push(url);
  }

  const onSelectSuggestionOrigin = (item) => {
    setOriginValue(item);
    console.log("Selected origin: ", item);
  }

  const onSelectSuggestionDestination = (item) => {
    setDestinationValue(item);
    console.log("Selected destination: ", item);
  }

  const swapLocations = () => {
    const temp = originValue;
    setOriginValue(destinationValue);
    setDestinationValue(temp);
  }
  
  return (
    <Layout>
      <div className="flex items-center">
        <div>

          <div className="text-center mb-[32px]">
            <h1 className="text-[36px] font-[600]">Where Would You Like To Go <span className="text-[#695aad]">Today ?</span> </h1>
          </div>
          <div>
            <div className="border flex flex-row w-[133px] justify-between rounded-[25px] mb-[9px]">
              <div className="flex-1 justify-center px-[7px] pt-[3px] bg-[#695aad] rounded-[25px]">
                <h6>Destination</h6>
              </div>
              <div className="flex-1 w-full text-center justify-center px-[7px] pt-[3px] rounded-[25px]">
                <h6>Lines</h6>
              </div>
            </div>
            <div className="flex flex-col gap-[20px] mb-[17px]">
              <SearchInput
                placeholder={"Kuala Lumpur...."}
                title={'Origin'}
                value={originValue}
                suggestions={originRecommended}
                onChange={(e) => searchOriginOnChange(e)}/>
              <div className="h-0 w-full bg-white flex justify-end">
                <div className="w-fit relative left-[10px]">
                  <div className="">
                    <div className=" relative right-[80px]">
                      <div className="border-l-4 border-dotted border-[#d5d5d5] h-[15px]" /> 
                      <div className="rounded-full w-[10px] h-[10px] bg-[#d5d5d5] relative right-[2.5px] top-[2px]"></div>
                    </div>
                    <div className="relative right-[60px] bottom-[25px]">
                      <div className="rounded-full w-[10px] h-[10px] bg-[#d5d5d5] relative right-[2.5px] top-[-2px]"></div>
                      <div className="border-l-4 border-dotted border-[#d5d5d5] h-[15px]" /> 
                    </div>
                  </div>
                  <div className="swap-icon  w-[30px] h-[0px] relative bottom-[50px] right-[35px]">
                    <SwapButton
                    onClick={swapLocations}/>
                  </div>
                </div>
              </div>
              
              <SearchInput
                placeholder={"Putrajaya...."}
                title={'Destination'}
                value={destinationValue}
                suggestions={destinationRecommended}
                onChange={(e) => searchDestinationChange(e)}/>
                
            </div>
            <Button
              text={"Search"}
              onClick={() => findButtonClick()}
              disabled={destinationValue === "" || originValue ===""}/>
          </div>
        </div>
      </div>
    </Layout>
  );
}