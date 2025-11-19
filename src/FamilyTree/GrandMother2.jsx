import { Circle, CircleUser, Plus, Trash, User } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const GrandMother2  = ({reload}) =>{

    const [grandMother2 , setGrandmother2] = useState({
        id: Date.now() ,
        name : "Full Name",
        src : "",
        show : false
    })

    const imgRef =  useRef(null);



 useEffect(() => {
       const grandMother2 = localStorage.getItem("grandMother2");
       if(grandMother2){
           setGrandmother2(JSON.parse(grandMother2));
       }
     }, []);
   
     useEffect(() => {
       if (!reload) {
         localStorage.setItem("grandMother2", JSON.stringify(grandMother2));
       }
     }, [grandMother2]);
    
    
const handleImageSrc = (e) => {
    const file = e.target.files[0];

    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result;
        setGrandmother2({...grandMother2 , src : base64String})
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImgRef = () =>{
    if(imgRef.current){
        imgRef.current.click()
    }
  }
    return(
        <div>
              <div className="flex items-center">
                            <div className="w-px h-[150px] bg-black relative top-[74px]"></div>
                            <div className="w-[75px] h-0.5 bg-black"></div>
                            {  !grandMother2.show ? 
                             <div>
                                <div className="h-[170px] w-[130px] bg-blue-500 flex justify-center items-center cursor-pointer">
                                <div className="h-10 w-10 bg-white rounded-full flex justify-center items-center">
                                    <Plus onClick={()=>setGrandmother2({...grandMother2 , show:true})}/>
                                </div>
                                </div>
                            </div>
                            :
                            <div>
                                <div className="h-[170px] w-[130px] bg-blue-500 flex flex-col p-2.5">
                                    <div className="flex justify-end text-lg text-white  rounded-md">
                                        <Trash
                                        onClick={()=>setGrandmother2({...grandMother2 , show : false , src:"", name : "Full Name"} )}
                                        style={
                                            { backgroundColor: "red",
                                          padding : "2px",
                                          cursor : "pointer"}}/>
                                    </div>
                                    <div className="text-8xl w-[90%] m-auto text-gray-400 bg-white rounded-full flex justify-center cursor-pointer">
                                   {
                                   grandMother2.src.length === 0 ? 
                                        <CircleUser height={"full"} width={"full"} onClick={handleImgRef}/> : 
                                   
                                   <img src={grandMother2.src} alt="img" className="w-full h-[99px] rounded-full"/>}
                                    </div>
                                    <div className="">
                                       {
                                        <>
                                        
                                        <input type="text" placeholder="full name" class="w-full bg-transparent outline-none text-center text-sm font-semibold" value={grandMother2.name}
                                        onChange={(e)=>{
                                            setGrandmother2({...grandMother2 , name : e.target.value})
                                        }}
                                        style={{border: "1px dashed white"}}></input>
                                        <input type="file"  className="hidden" ref={imgRef} onChange={(e)=>handleImageSrc(e)}/>
                                        </>
                                        }
                                    </div>
                                </div>
                            </div>}
                            </div>
        </div>
    )
}
export default GrandMother2;