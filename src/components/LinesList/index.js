import React from "react";
import TrainIcon from '@/images/icon/goog train.png';
import Image from "next/image";

const LinesList = ({data = []}) => {

    const lrt = data?.filter(d => d.category === "LRT");
    const mrl = data?.filter(d => d.category === "MRL");
    const mrt = data?.filter(d => d.category === "MRT");
    const brt = data?.filter(d => d.category === "BRT");


    console.log("lrt: ", lrt)
    console.log("mrt: ", mrt)
    return (
        <>
            <div className="flex flex-col gap-[23px]">
                {lrt.length > 0 &&
                <div>
                    <h4 className="mb-[5px]">LRT</h4>
                    <hr className="mb-[14px]"></hr>
                    <div className="flex flex-col gap-[14px]">
                    {
                        lrt.map((data , index)=> (
                            <div key={index} className="flex flex-row w-full justify-between items-center" >
                                <div className="flex gap-[6px]">
                                    <Image
                                        src={TrainIcon}
                                        width={30}
                                        alt="train-icon"/>
                                    <h2>{data.long_name}</h2>
                                </div>
                                <div style={{
                                    backgroundColor: `#${data.route_color}`,
                                    borderRadius: "50%",
                                    width: "19px",
                                    height: "19px",
                                }}></div>
                            </div>
                        ))
                    }
                    </div>
                    
                </div>}
                {mrt.length > 0 &&
                <div>
                    <h4 className="mb-[5px]">MRT</h4>
                    <hr></hr>
                    <div className="flex flex-col gap-[14px] mt-[14px]">
                    {
                        mrt.map((data , index)=> (
                            <div key={index} className="flex flex-row w-full justify-between items-center" >
                                <div className="flex gap-[6px]">
                                    <Image
                                        src={TrainIcon}
                                        width={30}
                                        alt="train-icon"/>
                                    <h2>{data.long_name}</h2>
                                </div>
                                <div style={{
                                    backgroundColor: `#${data.route_color}`,
                                    borderRadius: "50%",
                                    width: "19px",
                                    height: "19px",
                                }}></div>
                            </div>
                        ))
                    }
                    </div>
                </div>}
                {mrl.length > 0 &&
                <div>
                    <h4 className="mb-[5px]">MRL</h4>
                    <hr></hr>
                    <div className="flex flex-col gap-[14px] mt-[14px]">
                    {
                        mrl.map((data , index)=> (
                            <div key={index} className="flex flex-row w-full justify-between items-center" >
                                <div className="flex gap-[6px]">
                                    <Image
                                        src={TrainIcon}
                                        width={30}
                                        alt="train-icon"/>
                                    <h2>{data.long_name}</h2>
                                </div>
                                <div style={{
                                    backgroundColor: `#${data.route_color}`,
                                    borderRadius: "50%",
                                    width: "19px",
                                    height: "19px",
                                }}></div>
                            </div>
                        ))
                    }
                    </div>
                </div>}
                {brt.length > 0 &&
                <div>
                    <h4 className="mb-[5px]">BRT</h4>
                    <hr></hr>
                    <div className="flex flex-col gap-[14px] mt-[14px]">
                    {
                        brt.map((data , index)=> (
                            <div key={index} className="flex flex-row w-full justify-between items-center" >
                                <div className="flex gap-[6px]">
                                    <Image
                                        src={TrainIcon}
                                        width={30}
                                        alt="train-icon"/>
                                    <h2>{data.long_name}</h2>
                                </div>
                                <div style={{
                                    backgroundColor: `#${data.route_color}`,
                                    borderRadius: "50%",
                                    width: "19px",
                                    height: "19px",
                                }}></div>
                            </div>
                        ))
                    }
                    </div>
                </div>}
            </div>
        </>
    )
}

export default LinesList;