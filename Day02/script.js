import React from "react";
import ReactDOM from "react-dom/client";

const element = React.createElement("h1",{id:"first", className:"sandeep", style :{backgroundColor:"blue", fontSize:"40px", color:"pink"}},"Hello kaise ho")

const element2 = React.createElement("h2",{id:"second", className:"sandeep", style :{backgroundColor:"black", fontSize:"40px", color:"pink"}},"Maza aya kaisa raha")
// ReactDOM.render(element,document.getElementById('root'))

const div1 = React.createElement('div',{},[element,element2])

const Reactroot = ReactDOM.createRoot(document.getElementById('root'))

// Reactroot.render(element)
// Reactroot.render(element2)
Reactroot.render(div1)


// <div>
//    <h1>Hello coder </h1>
//    <h2>MAja aya aur kaisa rha</h2>
// </div> 

// <div>
//    <div>
//       <h1>
//          <p></p>
//       </h1>
//    </div>
// </div>


// JSX


