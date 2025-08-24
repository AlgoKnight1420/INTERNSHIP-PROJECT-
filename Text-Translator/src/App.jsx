import { useState } from "react"
import axios from "axios"
function App(){
const[ textInput,setTextInput]= useState("")
const [ selectValue,setselectValue]=useState("")
const[result,setResult]=useState("")


const handleText=async()=>{
try {
  const options = {
  method: 'POST',
  url: 'https://google-translator9.p.rapidapi.com/v2',
  headers: {
    'x-rapidapi-key': 'd99a6453cdmsh54fbaf64c38a3adp15b0e5jsn52d53cfcf692',
    'x-rapidapi-host': 'google-translator9.p.rapidapi.com',
    'Content-Type': 'application/json'
  },
  data: {
    q: `${textInput}`,
    target: `${selectValue}`,
    format: 'text'
  }
}; 
const response= await axios.request(options)
console.log(response?.data?.data?.translations?.[Number(0)]?.translatedText)
setResult(response?.data?.data?.translations?.[Number(0)]?.translatedText)
} catch (error) {
  console.log(error?.data)
  
}
}
  return(
    <div className="h-screen w-screen bg-slate-200">
      <div className="flex items-center flex-col gap-y-10  justify-center " >
      
        <h1 className="text-3xl text-zinc-700 font-bold">TEXT TRANSLATOR</h1>

        <div className="flex items-center justify-center flex-col gap-y-5" >
          <textarea name="input-text" className="bg-white h-30 w-[500px] border border-slate-700 outline-none rounded-ld text-lg px-5 py-2"  onChange={(e)=>setTextInput(e.target.value)} />        
          <textarea name="input-text"  className="bg-white h-30 w-[500px] border border-slate-700 outline-none rounded-lg text-lg px-5 py-2" value={result}  readOnly/>        
          </div>
          <div>
            <label htmlFor="options"> Converted Into:</label>
            <select name="value" className="bg-white px-2 py-1 rounded-lg border border-zinc-700 outline-none cursor-pointer "onChange={(e)=>setselectValue(e.target.value)} >
              <option value="">Select</option>
              <option value="hi">Hindi</option>
              <option value="bn">Bengali</option>
            </select>
          </div>
          <button className="bg-slate-700 text-slate-100 mx-auto w-[500px] py-2 rounded-lg cursoe-pointer " onClick={handleText}>Translate</button> 
      </div>

    </div>
  )

  
}export default App