import React, {useEffect} from "react";
import Image from "next/image";
import WalkingIcon from '@/images/icon/walk.png';
import TrainIcon from '@/images/icon/goog train.png';
import BusIcon from '@/images/icon/bus_google.png';
import RightIcon from '@/images/icon/right-icon.png'

const DetailCard = ({
        data ={}
    }) => {
    const duration = data?.duration || "";
    const arrivalTime = data?.arival_time || "";
    const departure_time = data?.departure_time || "";
    const transitObject = data?.steps?.map((item) => {
            return {
                distance: item.distance.text,
                duration: item.duration.text,
                travel_mode : item.travel_mode,
                icon: item.travel_mode === "TRANSIT" ? TrainIcon : WalkingIcon,
                name: item.travel_mode === "TRANSIT" ? item.transit_details.line.name : "",
                type: item.travel_mode === "TRANSIT" ? item.transit_details.line.vehicle.type : "",
                arival_stop: item.travel_mode === "TRANSIT" ? item.transit_details.arrival_stop.name : "",
                departure_stop: item.travel_mode === "TRANSIT" ? item.transit_details.departure_stop.name : "",
            } 
        }) || [];

    return (
        <>
            <div className="w-full h-[118px] bg-[#695aadFF] rounded-[25px] py-[18px] px-[25px]">
                <div className="flex gap-[2px] ">
                    <h2>{duration}</h2>
                    <>|</>
                    <div className="flex items-center">

                        <h3>Estimated arrival: {arrivalTime}</h3>  
                    </div>
                </div>
                <div className=" flex flex-row mb-[14px]">
                    {transitObject &&
                    transitObject.map((item, index) => (

                            <React.Fragment key={index}>
                                <Image
                                src={item.icon}
                                alt={index + "icon"}
                                key={index}
                                className="w-[30px] h-[30px]"
                                />
                                {
                                    index < transitObject.length -1 && 
                                    (
                                        <Image
                                            src={RightIcon}
                                            alt="right-icon"/>
                                    )
                                }
                            </React.Fragment>
                        )   
                    )
                    }

                </div>
                <div>
                    <h3>Leaves at: {departure_time}</h3>
                </div>

            </div>
        </>
    );
}

export default DetailCard;