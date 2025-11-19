import { Plus } from "lucide-react";
import { useState, useEffect } from "react";
import SiblingsCard from "./siblingsCard";


const Siblings = ({ reload }) => {
  const [siblings, setSiblings] = useState([]);

  useEffect(() => {
    const siblings = localStorage.getItem("siblings");
    if (siblings) {
      const parseData = JSON.parse(siblings);
      setSiblings(parseData);
    }
  }, []);
  useEffect(() => {
    if (!reload) {
      localStorage.setItem("siblings", JSON.stringify(siblings));
    }
  }, [siblings]);

  const addSiblings = () => {
    const newSibling = {
      id: Date.now(),
      name: "Full Name",
      src: "",
    };

    setSiblings([...siblings, newSibling]);
  };

  const handleDeleteSibling = (id) => {
    return setSiblings(siblings.filter((f) => f.id !== id));
  };

  return (
    <div className="relative right-[50px] w-full overflow-x-auto overflow-y-hidden">
      <div className="flex flex-row-reverse items-end gap-2 border border-black p-2 min-w-max">
        <div className="h-[170px] w-[130px] bg-blue-500 flex justify-center items-center">
          <div
            className="h-10 w-10 bg-white rounded-full flex justify-center items-center cursor-pointer"
            onClick={addSiblings}
          >
            <Plus height={"1em"} width={"1em"} />
          </div>
        </div>
        {siblings.map((data) => (
          <SiblingsCard
            data={data}
            key={data.id}
            setSiblings={setSiblings}
            handleDeleteSibling={handleDeleteSibling}
            siblings={siblings}
          />
        ))}
      </div>
    </div>
  );
};
export default Siblings;
