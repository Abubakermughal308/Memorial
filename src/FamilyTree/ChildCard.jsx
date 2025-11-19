import { CircleUser, Trash } from "lucide-react";
import { useRef } from "react";

const ChildCard = ({ data, child, setChild, handleDeleteChild }) => {
  const { name, src, id } = data;
  const imgRef = useRef(null);

  const handleImageSrc = (e, id) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result;
        setChild(
          child.map((D) =>
            D.id === id ? { ...D, src: base64String } : D
          )
        );
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImgRef = () => {
    if (imgRef.current) {
      imgRef.current.click();
    }
  };

  const handleNameChange = (e) => {
    setChild(
      child.map((D) =>
        D.id === id ? { ...D, name: e.target.value } : D
      )
    );
  };

  return (
    <div>
      <div className="h-[170px] w-[130px] bg-blue-500 flex flex-col p-2.5">
        <div className="flex justify-end text-lg text-white rounded-md">
          <Trash
            onClick={() => handleDeleteChild(id)}
            style={{
              backgroundColor: "red",
              padding: "2px",
              cursor: "pointer",
            }}
          />
        </div>
        <div className="text-8xl w-[90%] m-auto text-gray-400 bg-white rounded-full flex justify-center cursor-pointer">
          {!src || src.length === 0 ? (
            <CircleUser
              height={"full"}
              width={"full"}
              onClick={handleImgRef}
            />
          ) : (
            <img
              src={src}
              alt="img"
              className="w-full h-[99px] rounded-full object-cover"
            />
          )}
        </div>
        <div>
          <input
            type="text"
            placeholder="full name"
            className="w-full bg-transparent outline-none text-center text-sm font-semibold"
            value={name || ""}
            onChange={handleNameChange}
            style={{ border: "1px dashed white" }}
          />
          <input
            type="file"
            className="hidden"
            ref={imgRef}
            onChange={(e) => handleImageSrc(e, id)}
            accept="image/*"
          />
        </div>
      </div>
    </div>
  );
};

export default ChildCard;