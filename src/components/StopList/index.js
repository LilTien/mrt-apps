import React, {useState} from "react";

const StopList = ({
    data
}) => {

    const [expandedIndex, setExpendedIndex] = useState(null);

    const toggleExpande = (index) => {
        if(index === expandedIndex){
            setExpendedIndex(null);
            return;
        }
        setExpendedIndex(index);
    }

    return (
        <>
            <div className="w-full max-w-md ">
                <ul className="space-y-0">
                    {data.map((d, index) => (
                        <li key={index} className="relative">
                            <div className="flex items-start">
                                {/* Dot indicator */}
                                <div className="flex flex-col items-center mr-4 mt-1">
                                    <div className="w-2 h-2 rounded-full bg-white ring-4 ring-zinc-900">
                                    </div>
                                    {index < data.length -1 && 
                                    (
                                        <div 
                                            className="w-0.5 transition-all duration-300"
                                            style={{ 
                                                height: expandedIndex === index ? '120px' : '48px',
                                                backgroundImage: 'linear-gradient(to bottom, #52525b 50%, transparent 50%)',
                                                backgroundSize: '1px 8px',
                                                backgroundRepeat: 'repeat-y'
                                            }}
                                        ></div>
                                    )}
                                </div>
                                {/* Content */}
                                <div className="flex-1 pb-4">
                                    <button 
                                        onClick={() =>  toggleExpande(index)}
                                        className="text-left w-full text-white text-[12px] font-light tracking-wide hover:text-zinc-300 transition-colors">
                                            {d.stop_name}
                                    </button>
                                    <div 
                                        className=" overflow-hidden transition-all duration-300"
                                        style={{
                                            maxHeight: expandedIndex === index ? '200px' : '0',
                                            opacity: expandedIndex === index ? 1 : 0
                                        }}>
                                            <h3 className="text-zinc-400  leading-relaxed">
                                                Start time: {d.}
                                            </h3>

                                    </div>
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </>
    )
}

export default StopList;