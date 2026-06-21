import { useState } from "react"


 

function App() {

  const [color,setColor] = useState("gray")

  

  


  return (
 
    
       
    <div className="w-full h-screen duration-500 "

    
    style={{backgroundColor: color}}>
      <h1  className="font-bold text-amber-50  text-center">Background Changer</h1>
      <div className="fixed flex flex-wrap justify-center top-12 inset-x-0 px-2">
<div className="flex flex-wrap justify-center gap-3 shadow-lg bg-white rounded-xs px-3 py-2" >
 
 <button  onClick={()=> setColor("red")} className=" w-15 bg-red-600 rounded-xl text-amber-50 cursor-pointer">RED</button>
 <button onClick={()=> setColor("green")}  className=" w-15 bg-green-500 rounded-xl text-amber-50 cursor-pointer">Green</button>
 <button onClick={()=> setColor("blue")}  className=" w-15 bg-blue-950 rounded-xl text-amber-50 cursor-pointer">Blue</button>
 <button onClick={()=> setColor("yellow")}  className=" w-15 bg-yellow-500 rounded-xl text-amber-50 cursor-pointer">Yellow</button>
 <button onClick={()=> setColor("orange")}  className=" w-15 bg-orange-800 rounded-xl text-amber-50 cursor-pointer">Orange</button>
 
  </div>
        
      </div>

       </div>
  )
}

export default App
