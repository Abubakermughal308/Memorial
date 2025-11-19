import { Switch } from "@mui/material";
import { Editor } from "@tinymce/tinymce-react";
import { useEffect, useState } from "react";

const MyStory = ({pageColor,textColor ,reload}) =>{
    const [storyEnabled , setStoryEnabled] = useState("false")
    const [story , setStory] = useState("My Story")
    const [content , setContent ] = useState("Write Your Content Here")
   
    useEffect(()=>{
        const content = localStorage.getItem("MyStoryContent")
        if (content) {
                setContent(JSON.parse(content))
        }
        const myStory  = localStorage.getItem("myStory")
        if (myStory) {
            const parse = JSON.parse(myStory);
            setStory(parse.name)
            setStoryEnabled(parse.storyEnabled)
            
        }
    },[])

    useEffect(()=>{
        if(!reload){
            localStorage.setItem("MyStoryContent",JSON.stringify(content))
        }
    },[content])

    useEffect(()=>{
        if (!reload) {
            const myStory = {
                name : story ,
                storyEnabled : storyEnabled
            }
            localStorage.setItem("myStory",JSON.stringify(myStory)

            )
            
        }
    },[story , storyEnabled])
    
    return(
        <div className="mt-32 ">

           <div className="flex justify-between items-center ">
                <div className="flex flex-col gap-2.5">
                  <input
                    type="text"
                  
                    className={
                      " input-heading  outline-none font-[spectural] text-[25px] border border-dashed bg-transparent py-[5px] px-2.5 text-" +
                      textColor
                    }
                    value={story}
                    onChange={(e) => setStory(e.target.value)}
                  />
                  <h1 className={"h-1 w-16 bg-" + pageColor}></h1>
                </div>
                <div>
                  <Switch
                    className=""
                    checked={storyEnabled}
                    onChange={() => {
                      setStoryEnabled(!storyEnabled);
                      
                    }}
                    slotProps={{ input: { "aria-label": "controlled" } }}
                  />
                  <span className={`text-[16px] font-[Poppins] ${"text-"+textColor}`}>
                    Enable
                  </span>
                </div>
              </div>
             {storyEnabled && <div className="mt-10">
                 <Editor 
              
              textareaName="Content"
              initialValue={content}
              onEditorChange={(newText)=>setContent(newText)}
              apiKey="ocgwl3pebr31js38scku7niagw568oh267b7tgion207rq5v"
              />
             </div>}
        </div>
    )
}
export default MyStory;