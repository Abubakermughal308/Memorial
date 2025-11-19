import { Card } from "@mui/material";
import { Plus } from "lucide-react";
import { useEffect, useState } from "react";
import WifeCard from "./WifeCard";

const Wifes = ({reload}) => {
  const [wifes, setWifes] = useState([]);

 useEffect(() => {
    const wifes = localStorage.getItem("wifes");
    if (wifes) {
      const parseData = JSON.parse(wifes);
      setWifes(parseData);
    }
  }, []);
  useEffect(() => {
    if (!reload) {
      localStorage.setItem("wifes", JSON.stringify(wifes));
    }
  }, [wifes]);


  const addWifes = () => {
    const newWife = {
      id: Date.now(),
      name: "Full Name",
      src: "",
    };
    setWifes([...wifes, newWife]);
  };

  const handleDeleteWife = (id) => {
    return setWifes(wifes.filter((f) => f.id !== id));
  };

  return (
    <div>
      <div>
        <div className="w-[450px] overflow-x-auto overflow-y-hidden">
          <div className="w-max flex gap-2 border border-black p-2 items-end">
            <div className="h-[170px] w-[130px] bg-blue-500 flex justify-center items-center">
              <div
                className="h-10 w-10 bg-white rounded-full flex justify-center items-center cursor-pointer"
                onClick={addWifes}
              >
                <Plus />
              </div>
            </div>
             {wifes.map((data) => (
            <WifeCard
              data={data}
              key={data.id}
              setWifes={setWifes}
              handleDeleteWife={handleDeleteWife}
              wifes={wifes}
            />
          ))}
         
          </div>
          
        </div>
      </div>
    </div>
  );
};
export default Wifes;
