import React from "react"
import Header from "./Header"

export const TopBar: React.FC = () => {
    return (
        <div className="top-0 sticky shadow-lg shadow-black/5 z-10">
            <Header/>
        </div>
    )
}