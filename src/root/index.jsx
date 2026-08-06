import React from "react";
import {BrowserRouter, Route, Routes} from "react-router-dom";
 
export const Root = () =>{
    return (
    <BrowserRouter>
    <Routes>
        <Route path="/home" element={<h1>Home</h1>} />
        <Route path="/tests" element={<h1>Tests</h1>} />
        <Route path="/" element={<h1>Home</h1>} />
    </Routes>
    </BrowserRouter>
)
}

export default Root;