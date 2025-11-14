import React from "react";

const Layout = ({children}) => {

    return (
        <div className="w-full flex flex-col items-center px-4">
            {children}
        </div>
    )
}

export default Layout;