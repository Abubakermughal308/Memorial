import { Plus } from "lucide-react";
import ChildCard from "./ChildCard";
import { useState, useEffect } from "react";

const Childs = ({ reload }) => {
  const [child, setChild] = useState([]);
  
  useEffect(() => {
    const childData = localStorage.getItem("child");
    if (childData) {
      try {
        const parseData = JSON.parse(childData);
        setChild(Array.isArray(parseData) ? parseData : []);
      } catch (error) {
        console.error("Error parsing child data:", error);
        setChild([]);
      }
    }
  }, []);
  
  useEffect(() => {
    if (!reload) {
      localStorage.setItem("child", JSON.stringify(child));
    }
  }, [child, reload]);

  const addChilds = () => {
    const newChild = {
      id: Date.now(),
      name: "Full Name",
      src: "",
    };
    setChild([...child, newChild]);
  };

  const handleDeleteChild = (id) => {
    setChild(child.filter((f) => f.id !== id));
  };

  return (
 
     <div className="relative right-[50px] w-full overflow-x-auto overflow-y-hidden">
      <div className="flex flex-row-reverse items-end gap-2 border border-black p-2 min-w-max">
        <div className="h-[170px] w-[130px] bg-blue-500 flex justify-center items-center">
          <div
            className="h-10 w-10 bg-white rounded-full flex justify-center items-center cursor-pointer"
            onClick={addChilds}
          >
            <Plus height={"1em"} width={"1em"} />
          </div>
        </div>
        {child.map((data) => (
          <ChildCard
            data={data}
            key={data.id}
            setChild={setChild}
            handleDeleteChild={handleDeleteChild}
            child={child}
          />
        ))}
      </div>
    </div>
   
  );
};

export default Childs;