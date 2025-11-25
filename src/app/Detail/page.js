"use client"

import React, {useEffect, useState} from 'react';
import axios, { get } from 'axios';
import { useSearchParams } from "next/navigation";
import DetailCard from '@/components/Cards';
import Layout from '@/components/Layout';
import TopSearch from '@/components/TopSearch';
import { useRouter } from 'next/navigation';

import Map from '@/components/Maps';

//import steps
import Steps from '@/components/Steps';

import DetailSkeleton from '@/components/Skeleton/detailSekeleton';



function Detail() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const origin = searchParams.get("origin");
  const destination = searchParams.get("destination");

  const [originValue , setOriginValue] = useState(origin);
  const [destinationValue, setDestinationValue] = useState(destination);
  const [data, setData] = useState({});
  const [isExpand, setIsExpand] = useState(false);
  const [isShowDetail, setIsShowDetail] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  

  const getDirection = async (origin , dest) => {
    const filtOrigin = origin.replaceAll(" ", "+");
    const filtDest = dest.replaceAll(" ", "+");
    setOriginValue(origin);
    setDestinationValue(dest);
    try{
      setIsLoading(true);
      const response = await axios.get(`/Api/direction?origin=${filtOrigin}&destination=${filtDest}`);
      if(response){
        setData({
          distance: response?.data?.routes[0]?.legs[0]?.distance?.text,
          duration: response?.data?.routes[0]?.legs[0]?.duration?.text,
          arival_time : response?.data?.routes[0]?.legs[0]?.arrival_time?.text,
          departure_time : response?.data?.routes[0]?.legs[0]?.departure_time?.text,
          steps: response?.data?.routes[0]?.legs[0]?.steps,
          start_location: response?.data?.routes[0]?.legs[0]?.start_location,
          end_location: response?.data?.routes[0]?.legs[0]?.end_location,
        });
      }
      return response;
      
    }catch(e){
      console.error("error find location : " , e);
      return;
    }finally{
      setIsLoading(false);
    }
    
    
  }

  const originOnChange = (e) => {
    setOriginValue(e.target.value);
  }
  const destinationOnChange = (e) => {
    setDestinationValue(e.target.value);
  }

  const onSubmit = () => {
    getDirection(originValue, destinationValue);
    setIsShowDetail(false);
    setIsExpand(false);
    const url = `/Detail?destination=${destinationValue}&origin=${originValue}`;
    router.push(url);
  }

  useEffect(() => {
    try{
        getDirection(origin, destination);
        setIsShowDetail(false);
        
    }catch(e){
        console.error(e);
    }
  },[]);

  return (
    <>
      <TopSearch
        isExpand={isExpand}
        setIsExpand={setIsExpand}
        originValue={originValue}
        destinationValue={destinationValue}
        originOnchange={(e) => originOnChange(e)}
        destinationOnchange={(e) => destinationOnChange(e)}
        onSubmit={onSubmit}/>

      <Layout>
        <div className='flex flex-col w-full h-screen'>
          
          
          {!isLoading && isShowDetail ?
          
            (
            <div className={`w-full flex flex-col gap-[17px] ${isExpand ? 'mt-[400px]' : 'mt-[180px]'} transition-all duration-500 ease-in-out `}>
              <h1 className='text-[24px] font-[#d5d5d5] font-[700] '>{origin} - {destination}</h1>
              <div className=''>
                <Map
                  originCoordinate={data.start_location}
                  destinationCoordinate={data.end_location}></Map>
              </div>
              <h2 className=' mt-[22px]'>
                {data?.duration} | {data?.distance}
              </h2>
              <Steps
                data={data?.steps}/>
            </div>
            )
          :
          (
            isLoading ? <DetailSkeleton/>:
            <div 
              className={`w-full ${isExpand ? 'mt-[400px]' : 'mt-[180px]'} transition-all duration-500 ease-in-out `}
              onClick={() => setIsShowDetail(true)}>
              <DetailCard
                data={data}/>
            </div>
          )
          }
          
        </div>

        
      </Layout>
    </>

  )
}

export default Detail;