import { Switch } from "@mui/material";
import { MoveRight, Trash, X } from "lucide-react";
import { useEffect, useEffectEvent, useState } from "react";

const MemoryWall  = ({textColor ,pageColor , reload , setShowAddMemory ,showAddMemory , memoryData , handleDeleteMemoryData})=>{
    const [name , setName] = useState("Memory Wall")
    const [memoryWallEnabled, setMemoryWallEnabled] = useState(false)


      const d = new Date();




      useEffect(()=>{
            
            const memoryWall  = localStorage.getItem("memoryWall")
            if (memoryWall) {
                const parse = JSON.parse(memoryWall);
                setName(parse.name)
                setMemoryWallEnabled(parse.memoryWallEnabled)
                
            }
        },[])

    useEffect(()=>{
            if (!reload) {
                const memoryWall = {
                    name : name ,
                    memoryWallEnabled : memoryWallEnabled
                }
                localStorage.setItem("memoryWall",JSON.stringify(memoryWall)
    
                )
                
            }
        },[name , memoryWallEnabled])

        useEffect(()=>{
            if(!reload){
                localStorage.setItem("memoryData" , JSON.stringify(memoryData))
            }
        },[memoryData])





    return(
        <div className="pt-32 "  >
            <div className="flex justify-between items-center ">
                <div className="flex flex-col gap-2.5">
                  <input
                    type="text"
                  
                    className={
                      " input-heading  outline-none font-[spectural] text-[25px] border border-dashed bg-transparent py-[5px] px-2.5 text-" +
                      textColor
                    }
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                  <h1 className={"h-1 w-16 bg-" + pageColor}></h1>
                </div>
                <div>
                  <Switch
                    className=""
                    checked={memoryWallEnabled}
                    onChange={() => {
                      setMemoryWallEnabled(!memoryWallEnabled);
                      
                    }}
                    slotProps={{ input: { "aria-label": "controlled" } }}
                  />
                  <span className={`text-[16px] font-[Poppins] ${"text-"+textColor}`}>
                    Enable
                  </span>
                </div>
              </div>
                   { memoryWallEnabled &&<>
                    <div className="flex justify-between items-center my-10 max-sm:text-sm">
                     <p className={"font-[Poppins]  text-"+textColor}>
                        To live in the hearts we leave behind is not to die. 
                        <br />
                        Please share your Photos and Memories about the beloved
                     </p>
                     <button className={`${"text-"+textColor} px-6 cursor-pointer font-[Poppins] py-2.5 mb-5 ${"bg-"+pageColor}`} onClick={()=>setShowAddMemory(!showAddMemory)}>
                            Contribute
                     </button>
                    
                   </div>
                    {
                       memoryData.map((data)=>(
                        <div className="mt-4 px-5 pt-5 pb-10 shadow-lg" key={data.id}>
                        <div className="flex justify-between items-center">
                            <p className={"text-" + textColor}>
                        {d.toDateString()}
                            </p>
                            <div className="flex items-center gap-3">
                                <select class="px-4 py-2 bg-white "><option>Selected</option><option>Pending</option></select>
                                <Trash className={"cursor-pointer text-"+textColor} onClick={()=>handleDeleteMemoryData(data.id)}/>
                            </div>
                        </div>
                        <h2 className={"mt-4 text-"+pageColor}>{data.message}</h2>
                        <div className="flex justify-end">
                            <h1 className={"text-3xl font-[Poppins] text-"+textColor}>{data.name}</h1>
                        </div>
                        <div className="flex items-center flex-wrap gap-2">
                           {
                            data.images.map((img)=>(
                                <img src={img.src} key={img.id} className="w-[150px] h-[120px] mt-5 rounded-md" alt="img" />
                            ))
                           }
                        </div>
                   </div>
                       )) 
                    }
                   </>
                   
                   
                   }

        </div>
    )
}

export default MemoryWall;




