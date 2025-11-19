import { Switch } from "@mui/material";
import { Plus, Trash, Trash2, Trash2Icon, TrashIcon } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

const Favourite = ({ textColor, pageColor, reload }) => {
  const [favourite, setFavourite] = useState("Favourite");
  const [favouriteEnabled, setFavouriteEnabled] = useState(false);
  const [favouriteTask, setFavouriteTask] = useState([]);

  useEffect(() => {
    const favouriteValue = localStorage.getItem("favouriteValue");
    const favouriteTask = localStorage.getItem("favouriteTask")
    if (favouriteValue) {
      const parse = JSON.parse(favouriteValue);
      setFavourite(parse.favourite);
      setFavouriteEnabled(parse.favouriteEnabled);
    }
    if (favouriteTask) {
      const parse = JSON.parse(favouriteTask);
     setFavouriteTask(parse)
    }
  }, []);

  useEffect(() => {
    storeFavouriteValue();
  }, [favourite, favouriteEnabled]);

  useEffect(()=>{
   if(!reload){
     localStorage.setItem("favouriteTask" , JSON.stringify(favouriteTask))
   }
  },[favouriteTask])

  const storeFavouriteValue = useCallback(() => {
    const newValue = {
      favourite: favourite,
      favouriteEnabled: favouriteEnabled,
    };
    if (!reload) {
      localStorage.setItem("favouriteValue", JSON.stringify(newValue));
    }
  }, [favourite, favouriteEnabled]);

  const addFavouriteTasks = () => {
    const newTask = {
        id : Date.now(),
      value: "",
      response: "",
    };

    setFavouriteTask([...favouriteTask, newTask]);
  };
  const handleDeleteTask =(id)=>{
   const updatedArr = favouriteTask.filter((f)=>
                   f.id !== id
              )
              setFavouriteTask(updatedArr)
  }




  return (
    <div className="mt-32 ">
      <div className="flex justify-between items-center ">
        <div className="flex flex-col gap-2.5">
          <input
            type="text"
            className={
              " input-heading  outline-none font-[spectural] text-[25px] border border-dashed bg-transparent py-[5px] px-2.5 text-" +
              textColor
            }
            value={favourite}
            onChange={(e) => setFavourite(e.target.value)}
          />
          <h1 className={"h-1 w-16 bg-" + pageColor}></h1>
        </div>
        <div>
          <Switch
            className=""
            checked={favouriteEnabled}
            onChange={() => {
              setFavouriteEnabled(!favouriteEnabled);
            }}
            slotProps={{ input: { "aria-label": "controlled" } }}
          />
          <span className={`text-[16px] font-[Poppins] ${"text-" + textColor}`}>
            Enable
          </span>
        </div>
      </div>
     {favouriteEnabled && <div className="flex flex-col gap-10">
        <div className="flex flex-wrap items-start gap-3  my-3 ">
          {
          favouriteTask.length === 0 ? "":
          favouriteTask.map((task) => 
          (
                 <div key={task.id} className="flex flex-col gap-2 px-5 py-[25px] shadow-lg w-[320px]">
              <Trash className="self-end text-red-600 cursor-pointer" onClick={()=>{
                handleDeleteTask(task.id)
              }}/>
              <input
                type="text"
                value={task.value}
                className={`favourite-input bg-transparent outline-none w-full font-[poppins] border-gray-100 px-2 py-1 border-[0.5px] ${
                  "text-" + textColor
                }`}
                placeholder="What's your {firstname's} favourite"
                onChange={(e)=>{
                    setFavouriteTask(
                        favouriteTask.map(
                            (ft)=>
                                ft.id === task.id ? {
                                    ...ft , 
                                    value : e.target.value
                                } :
                                ft
                          
                        )
                    )
                }}
              />
              <textarea
                name="favouriteText"
                id=""
                className={`border-gray-100 px-2 py-1 w-full favourite-input h-[81px]  bg-transparent outline-none border-[0.5px]  font-[poppins] ${
                  "text-" + textColor
                } `}
                placeholder="Your Response Here"
                value={task.response}
                onChange={(e)=>
                     setFavouriteTask(
                        favouriteTask.map(
                            (ft)=>
                                ft.id === task.id ? {
                                    ...ft , 
                                    response : e.target.value
                                } :
                                ft
                          
                        )
                    )
                }
              ></textarea>
            </div>
            )
         
        
        )}
        </div>
        <div>
          <button
          onClick={addFavouriteTasks}
            className={`flex items-center gap-2 px-[30px] py-2.5 cursor-pointer ${
              "bg-" + pageColor
            } ${" text-" + textColor}`}
          >
            <Plus size={20} />
            <span>Add More</span>
          </button>
        </div>
      </div>}
    </div>
  );
};
export default Favourite;
