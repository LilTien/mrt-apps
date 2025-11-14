'use client'
import React from "react";
import WalkIcon from '../../images/icon/walk.png';
import BusIcon from '../../images/icon/bus_google.png';
import TransitIcon from '../../images/icon/train google.png';
import Image from "next/image";

const Steps = ({
    data
}) => {

    console.log("stepp: ", data)

    return (
        <>
            <div className="">
                {data?.map((item, index) => (
                    <div key={index} className="relative flex items-start border-b-[0.5px]">
                        {/*left content*/ }
  
                        {/*right content*/ }
                        <div className="flex-1 mb-[14px] mt-[25px]">
                            {/* Header */}
                            <div className="mb-2">
                            <h2 className="font-semibold text-lg">
                                {item.html_instructions}
                            </h2>
                            <p className="text-sm text-gray-400">
                                {item.duration.text} | {item.distance.text}
                            </p>
                            </div>

                            {/* WALKING steps */}
                            {item.travel_mode === "WALKING" && (
                            <div className="text-sm text-gray-300 space-y-1">
                                <p className="font-medium">Steps:</p>
                                {item.steps.map((s, i) => (
                                <div
                                    key={i}
                                    className="flex flex-row gap-[20px] py-1"
                                >
                                    <span
                                    className="w-[60%]"
                                    dangerouslySetInnerHTML={{ __html: s.html_instructions }}
                                    />
                                    <span className="w-[40%] text-right">
                                    {s.duration.text} | {s.distance.text}
                                    </span>
                                </div>
                                ))}
                            </div>
                            )}

                            {/* BUS or MRT info */}
                            {item.travel_mode !== "WALKING" && (
                            <div className="text-sm text-gray-300">
                                {item.transit_details?.departure_stop?.name && <p>{item.transit_details?.departure_stop?.name}</p>}
                                <p>Departure time: {item.transit_details?.departure_time?.text}</p>
                            </div>
                            )}
                        </div>
                    </div>

                    ))
                }
            </div>
        </>
    );
}

export default Steps;