import { Switch } from "@mui/material";
import { Plus } from "lucide-react";
import { useEffect, useEffectEvent, useState } from "react";
import GrandFather from "./GrandFather";
import GrandMother from "./GrandMother";
import GrandFather2 from "./GrandFather2";
import GrandMother2 from "./GrandMother2";
import Father from "./Father";
import Mother from "./Mother";
import Siblings from "./Siblings";
import Wifes from "./Wifes";
import Childs from "./Childs";

const FamilyTree  = ({pageColor , textColor,reload , userImg})=>{
    const [name , setName] = useState("Family Tree");
    const [treeSwitch , setTreeSwitch] = useState(false);
    const [grandFather , setGrandFather] = useState({
    })

    useEffect(()=>{
    const familyTree = localStorage.getItem("familyTree");
    if(familyTree){
        const parseData = JSON.parse(familyTree);
        setName(parseData.name);
        setTreeSwitch(parseData.treeSwitch)
    }
    },[])

    useEffect(()=>{
        const familyTree = {
            name :name,
            treeSwitch : treeSwitch
        }
        if(!reload){
            localStorage.setItem("familyTree" , JSON.stringify(familyTree))
        }
    },[name , treeSwitch])
    return(
        <div className="mt-32 pb-32">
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
                            checked={treeSwitch}
                            onChange={() => {
                              setTreeSwitch(!treeSwitch);
                              
                            }}
                            slotProps={{ input: { "aria-label": "controlled" } }}
                          />
                          <span className={`text-[16px] font-[Poppins] ${"text-"+textColor}`}>
                            Enable
                          </span>
                        </div>
                      </div>
                      <div className="mt-32">
                        <div className="flex items-center justify-center px-5 gap-3">
                            <div className="flex items-center">
                            <GrandFather  reload={reload}/>
                            <GrandMother reload={reload}/>
                          
                            
                            </div>
                            <div className="flex items-center">
                          <GrandFather2  reload={reload}/>
                          <GrandMother2  reload={reload}/>
                           
                            </div>

                        </div>
                        <div className="flex justify-between items-center pt-16 px-[189px]">
                             <div className="flex items-center">
                            <Father reload={reload}/>
                           <Mother reload={reload}/>
                            
                            </div>
                        </div>
                        <div className="flex items-center mt-[39px] px-10">
                            <div className="flex justify-end items-center">
                            <div className="flex w-[450px] flex-col items-center relative bottom-6">
                                <div className="w-[187px] h-px bg-black relative left-[193px]"> </div>
                                <div className="w-0.5 h-[30px] bg-black relative left-[100px] top-0"></div>
                                <Siblings reload={reload}/>
                            </div>
                            </div>
                            <div className="bg-blue-500">
                            <div className="h-[170px] w-[130px] flex justify-center items-center">
                            <div className="h-[110px] w-[85%] bg-white rounded-full flex justify-center items-center p-2">
                                <img src={userImg} alt="User" className="h-full w-full rounded-full" />
                            </div>
                            </div>
                            </div>
                            <div className="flex items-center">
                            <div className="h-0.5 w-[100px] bg-black"></div>
                           <Wifes reload={reload}/>
                            </div>
                          
                        </div>
                          <div className="flex justify-center">
                            <div className="flex w-[750px] flex-col items-center relative bottom-6">
                                <div className="w-0.5 h-[30px] bg-black relative top-0"></div>
                                <Childs reload={reload}/>
                            </div>
                            </div>

                      </div>
        </div>
    )
}
export default FamilyTree;