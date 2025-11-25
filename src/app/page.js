"use client"

import Image from "next/image";
import React, {useState, useEffect} from 'react';
import styles from "./page.module.css";
import SearchInput from "@/components/SearchInput";
import Button from "@/components/Button";
import TransferArrom from '../images/logo/arrows.png';
import { useRouter } from "next/navigation"
import { useAppStore } from "@/Store/useAppStore";

// import SwapIcon from '../images/icon/swap.png';
import SwapButton from "@/components/Button/swapButton";


import axios from 'axios';

import CompanyLogo from '../images/logo/main-logo-rmbg.png';
import Layout from "@/components/Layout";

export default function Home() {
  const router = useRouter();
  //from zus stand
  const setRoutesList = useAppStore((state) => state.setRoutes);
  const view = useAppStore((state) => state.view);
  const setView = useAppStore((state) => state.setView);
    
  const [originValue, setOriginValue] = useState("");
  const [destinationValue, setDestinationValue] = useState("");
  const [originRecommended, setOriginRecommended] = useState([]);
  const [destinationRecommended, setDestinationRecommended] = useState([]);
  const [search , setSearch] = useState(view);
  const [linesValue, setLinesValue] = useState("");
  const [linesRecommended, setLinesRecommended] = useState([]);
  const [stopsData, setStopsData] = useState([]);

  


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

  const getStops = async (routes) => {
    try{
      const response = await axios.get(`/Api/stops?query=${routes}`)
      if(response){
        console.log("response : ", response.data);
        setRoutesList(response.data);
        return response.data || [];
      }else{
        console.log("no response")
      }
    }catch(e){
      console.error(e)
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

  useEffect(() => {
    const handler = setTimeout(async () => {
      if(linesValue.trim() !== ""){
        const suggestions = await getStops(linesValue);
        const newSuggestions = suggestions.map(s => s.long_name);
        setLinesRecommended(newSuggestions);
      }else{
        setLinesRecommended([]);
      }
    }, 500)
    return () => clearTimeout(handler);
  }, [linesValue])

  const searchOriginOnChange = (e) => {
    setOriginValue(e.target.value);
  };

  const searchDestinationChange = (e) => {
    setDestinationValue(e.target.value);
  };

  const searchLinesonChange = (e) => {
    setLinesValue(e.target.value);
  }

  const findButtonClick = () => {
    const url = `/Detail?destination=${destinationValue}&origin=${originValue}`;
    router.push(url);
  }

  const findLinesClick = () => {
    const url = `/Lines?routes=${linesValue ? linesValue : "all"}`;
    router.push(url);
  }

  const swapLocations = () => {
    const temp = originValue;
    setOriginValue(destinationValue);
    setDestinationValue(temp);
  }

  
  return (
    <Layout>
      <div className="h-screen flex items-center justify-center">
        <div>

          <div className="text-center mb-[32px]">
            <h1 className="text-[36px] font-[600]">Where Would You Like To Go <span className="text-[#695aad]">Today ?</span> </h1>
          </div>
          <div>
            <div className="border flex flex-row w-[133px] justify-between rounded-[25px] mb-[9px]">
              <div 
                className={`flex-1 justify-center px-[7px] pt-[3px] ${search === "destination" && "bg-[#695aad]"}  rounded-[25px] `}
                onClick={() => {
                  setSearch('destination')
                  setView('destination')}}>
                <h6>Destination</h6>
              </div>
              <div 
                className={`flex-1 w-full text-center justify-center ${search === "lines" && "bg-[#695aad]"} px-[7px] pt-[3px] rounded-[25px]`}
                onClick={() => {
                    setSearch('lines');
                    setView("lines");
                  }}
                >
                <h6>Lines</h6>
              </div>
            </div>
            <div className="flex flex-col gap-[20px] mb-[17px]">
              {search === "destination"  ? 
              <>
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
                <Button
                  text={"Search"}
                  onClick={() => findButtonClick()}
                  disabled={destinationValue === "" || originValue ===""}/>
              </>
              
            :
            <>
              <SearchInput
                placeholder={"Mrt Putrajaya"}
                title={"Lines"}
                value={linesValue}
                suggestions={linesRecommended}
                onChange={(e) => searchLinesonChange(e)}/>
              <Button
                  text={"See All"}
                  onClick={() => findLinesClick()}
                  notFilled={true}/>
              <Button
                  text={"Search"}
                  onClick={() => findLinesClick()}
                  disabled={linesValue ===""}/>
            </>
            }
              
                
            </div>
            
          </div>
        </div>
      </div>
    </Layout>
  );
}