import React from "react"
import { useState } from "react"

function App(){
 const [length,SetLength]= useState("")

 const[password,setPassword]=useState("")
 const generatePassword=()=>{
const char="0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&*()_+|"
let pass=""
for(let i=1;i<=Number(length);i++){
  const index= Math.floor(Math.random()*char.length)
  pass+=char[index]
}
return pass
 }

 const handleclick=(e)=>{
e.preventDefault()
return setPassword(generatePassword())
 }
 
 
  return(
    <div className="bg-green-900 h-screen w-screen flex items-center justify-center">
<div className="w-[550px] h-56 bg-green-300 rounded-lg  flex items-center justify-center flex-col gap-y-5">
<h1 className="text-xl font-semibold  ">RANDOM STRING GENERATOR</h1>
<div className="flex items-center justify-center gap-x-4">
  <input type="number" className="h-7 p-x-2 rounded-md text-center outline-none" onChange={(e)=>{SetLength(e.target.value)}}>
  </input>
  <button className="bg-black text-white rounded-md" onClick={handleclick}>Click</button>
</div>
<input type="text" className="h-7 rounded-md outline-none text-center  flex" value={password} readOnly></input>
</div>
    </div>
  )
}
  
export default App