"use client"

import React, { useState , useEffect} from "react";
import LinesTopSearch from "@/components/TopSearch/lines";
import { useSearchParams } from "next/navigation";
import { useAppStore } from "@/Store/useAppStore";
import { useRouter } from "next/navigation"
import axios from "axios";

import LinesList from "@/components/LinesList";
import StopList from "@/components/StopList";


const openAndCloseTime = {
    pyl: {
        monToSat:{
            kwasaDamansara:{
                firstTrain: "6:00 am",
                lastTrain: "11:36pm"
            },
            putrajaya:{
                firstTrain: "6:00 am",
                lastTrain: "11:34pm"
            }
        },
        sun: {
            kwasaDamansara:{
                firstTrain: "6:00 am",
                lastTrain: "11:00pm"
            },
            putrajaya:{
                firstTrain: "6:00 am",
                lastTrain: "11:05pm"
            }
        }
        
    },
    kjl: {
        monToSat:{
            kwasaDamansara:{
                firstTrain: "6:00 am",
                lastTrain: "11:35pm"
            },
            kajang:{
                firstTrain: "6:00 am",
                lastTrain: "11:30pm"
            }
        },
        sun: {
            kwasaDamansara:{
                firstTrain: "6:00 am",
                lastTrain: "11:05pm"
            },
            kajang:{
                firstTrain: "6:00 am",
                lastTrain: "11:00pm"
            }
        }
        
    },
    sb: {
        monToSat:{
            gombak:{
                firstTrain: "6:00 am",
                lastTrain: "11:35pm"
            },
            putraHeight:{
                firstTrain: "6:00 am",
                lastTrain: "11:20pm"
            }
        },
        sun: {
            gombak:{
                firstTrain: "6:00 am",
                lastTrain: "11:17pm"
            },
            putraHeight:{
                firstTrain: "6:00 am",
                lastTrain: "11:50pm"
            }
        }
        
    },
    sp: {
        monToSun:{
            sentulTimur:{
                firstTrain: "6:00 am",
                lastTrain: "11:49pm"
            },
            putraHeight:{
                firstTrain: "6:00 am",
                lastTrain: "11:30pm"
            }
        },
        
    },
    ap: {
        monToSun:{
            sentulTimur:{
                firstTrain: "6:00 am",
                lastTrain: "11:53pm"
            },
            ampang:{
                firstTrain: "6:00 am",
                lastTrain: "11:30pm"
            }
        },
        
    },
    mr: {
        monToSat:{
            klSentral:{
                firstTrain: "6:00 am",
                lastTrain: "11:30pm"
            },
            titiwangsa:{
                firstTrain: "6:00 am",
                lastTrain: "11:55pm"
            }
        },
        sun: {
            klSentral:{
                firstTrain: "6:00 am",
                lastTrain: "11:30pm"
            },
            titiwangsa:{
                firstTrain: "6:00 am",
                lastTrain: "11:55pm"
            }
        }
        
    },
    brt: {
        monToSat:{
            firstTrain: "6:00 am",
            lastTrain: "12:00am"
        },
        sun: {
            firstTrain: "6:00 am",
            lastTrain: "12:00am"
        }
        
    },


    

}



function Lines () {
    const router = useRouter();
    const searchParams = useSearchParams();
    const query = searchParams.get("routes");
    const [linesValue, setLinesValue] = useState("");
    const [isShowDetail, setIsShowDetail] = useState(true);
    const [data, setData] = useState([{}]);

    //zustand
    const routesList = useAppStore((state) => state.routes);
    const setRoutesList = useAppStore((state) => state.setRoutes);


 
    const linesOnChange = (e) => {
        setLinesValue(e.target.value);
    }

    const findStartAndLastTrain =(train) => {
        let ans;
        if(train === "AG"){
            ans = {
                firstStart: openAndCloseTime.ap.monToSun.ampang.firstTrain,
                firstLast: openAndCloseTime.ap.monToSun.ampang.lastTrain,
                secStart: openAndCloseTime.ap.monToSun.sentulTimur.firstTrain,
                secLast: openAndCloseTime.ap.monToSun.sentulTimur.lastTrain,
                pubFirstStart: null,
                pubFirstLast: null,
                pubSecStart: null,
                pubSecLast: null,
            }
        }
        if(train === "PH"){
            ans = {
                firstStart: openAndCloseTime.sp.monToSun.sentulTimur.firstTrain,
                firstLast: openAndCloseTime.sp.monToSun.sentulTimur.lastTrain,
                secStart: openAndCloseTime.sp.monToSun.putraHeight.firstTrain,
                secLast: openAndCloseTime.sp.monToSun.putraHeight.lastTrain,
                pubFirstStart: null,
                pubFirstLast: null,
                pubSecStart: null,
                pubSecLast: null,
            }
        }
        else if(train === "KJ"){
            ans = {
                firstStart: openAndCloseTime.sb.monToSat.gombak.firstTrain,
                firstLast: openAndCloseTime.sb.monToSat.gombak.lastTrain,
                secStart: openAndCloseTime.sb.monToSat.putraHeight.firstTrain,
                secLast: openAndCloseTime.sb.monToSat.putraHeight.lastTrain,
                pubFirstStart: openAndCloseTime.sb.sun.gombak.firstTrain,
                pubLastStart: openAndCloseTime.sb.sun.gombak.lastTrain,
                pubSecStart: openAndCloseTime.sb.sun.putraHeight.firstTrain,
                pubSecLast: openAndCloseTime.sb.sun.putraHeight.lastTrain,
            }
        }
        else if(train === "PY"){
            ans = {
                firstStart: openAndCloseTime.pyl.monToSat.kwasaDamansara.firstTrain,
                firstLast: openAndCloseTime.pyl.monToSat.kwasaDamansara.lastTrain,
                secStart: openAndCloseTime.pyl.monToSat.putrajaya.firstTrain,
                secLast: openAndCloseTime.pyl.monToSat.putrajaya.lastTrain,
                pubFirstStart: openAndCloseTime.pyl.sun.kwasaDamansara.firstTrain,
                pubLastStart: openAndCloseTime.pyl.sun.kwasaDamansara.lastTrain,
                pubSecStart: openAndCloseTime.pyl.sun.putrajaya.firstTrain,
                pubSecLast: openAndCloseTime.pyl.sun.putrajaya.lastTrain,
            }
        }
        else if(train === "KGL"){
            ans = {
                firstStart: openAndCloseTime.kjl.monToSat.kwasaDamansara.firstTrain,
                firstLast: openAndCloseTime.kjl.monToSat.kwasaDamansara.lastTrain,
                secStart: openAndCloseTime.kjl.monToSat.kajang.firstTrain,
                secLast: openAndCloseTime.kjl.monToSat.kajang.lastTrain,
                pubFirstStart: openAndCloseTime.kjl.sun.kwasaDamansara.firstTrain,
                pubLastStart: openAndCloseTime.kjl.sun.kwasaDamansara.lastTrain,
                pubSecStart: openAndCloseTime.kjl.sun.kajang.firstTrain,
                pubSecLast: openAndCloseTime.kjl.sun.kajang.lastTrain,
            }
        }else{
            return;
        }
        return ans;
    }
    }
    const onSubmit = () => {
        const url = `/Lines?routes=${linesValue ? linesValue : "all"}`;
        router.push(url);
    }

    const filterQuery = (query) => {
        const queryArray = query.split(" ");
        const filt = queryArray[0] + " " + queryArray[1];
        // console.log("filt query ", filt)
        return filt;
    }

    const getDetail = async (lines) => {
        try{
            const response = await axios.get(`/Api/linesDetail?stop_id=${lines}`)
            setData(response.data)
        }catch(e){
            console.error(e)
        }
    }

    const getLines = async () => {
        console.log("query : ", query)
        try{
          const response = await axios.get(`/Api/stops?query=${filterQuery(query)}`)
          setLinesValue(filterQuery(query))
          if(response){
            const data = response.data;
            console.log("response : ", response.data);
            setRoutesList(data);   
            getDetail(data[0].id);
            return response.data || [];
          }else{
            console.log("no response")
          }
        }catch(e){
          console.error(e)
        }
    }

    useEffect(() => {
        getLines();
        getDetail()
    },[])


    return (
        <>
            <LinesTopSearch
                linesValue={linesValue}
                linesOnChange={linesOnChange}
                onSubmit={onSubmit}/>
            
            {
                isShowDetail ? 
                    <div className=" mt-[180px]">
                        <div className="mb-[31px]">

                            <h1 className="text-[18px]">{query}</h1>    
                            <h4>Monday ~ Friday: </h4>
                        </div>
                        <div className="ml-[36px]">
                            <StopList data={data}/>
                        </div>
                    </div>
                :
                    <div className="mt-[180px]">
                        <LinesList
                            data={routesList}/>
                            
                    </div>
            }
            
        </>
    );

}

export default Lines;