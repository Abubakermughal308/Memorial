import { CircleUser, Plus, Trash } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const Father = ({reload}) =>{

  const [father, setFather] = useState({
    id: Date.now(),
    name: "Full Name",
    src: "",
    show: false,
  });

  const imgRef = useRef(null);

  useEffect(() => {
    const father = localStorage.getItem("father");
    if(father){
        setFather(JSON.parse(father));
    }
  }, []);

  useEffect(() => {
    if (!reload) {
      localStorage.setItem("father", JSON.stringify(father));
    }
  }, [father]);

  const handleImageSrc = (e) => {
    const file = e.target.files[0];

    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result;
        setFather({ ...father, src: base64String });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImgRef = () => {
    if (imgRef.current) {
      imgRef.current.click();
    }
  };





    return(
        <div>
            <div className="flex items-center">
                                       {!father.show ? <div>
                                            <div className="h-[170px] w-[130px] bg-blue-500 flex justify-center items-center cursor-pointer">
                                            <div className="h-10 w-10 bg-white rounded-full flex justify-center items-center">
                                                <Plus onClick={() => setFather({ ...father, show: true })}/>
                                            </div>
                                            </div>
                                        </div>:
                                        <div>
            <div className="h-[170px] w-[130px] bg-blue-500 flex flex-col p-2.5">
              <div className="flex justify-end text-lg text-white  rounded-md">
                <Trash
                  onClick={() =>
                    setFather({
                      ...father,
                      show: false,
                      src: "",
                      name: "Full Name",
                    })
                  }
                  style={{
                    backgroundColor: "red",
                    padding: "2px",
                    cursor: "pointer",
                  }}
                />
              </div>
              <div className="text-8xl w-[90%] m-auto text-gray-400 bg-white rounded-full flex justify-center cursor-pointer">
                {father.src.length === 0 ? (
                  <CircleUser
                    height={"full"}
                    width={"full"}
                    onClick={handleImgRef}
                  />
                ) : (
                  <img
                    src={father.src}
                    alt="img"
                    className="w-full h-[99px] rounded-full"
                  />
                )}
              </div>
              <div className="">
                {
                  <>
                    <input
                      type="text"
                      placeholder="full name"
                      class="w-full bg-transparent outline-none text-center text-sm font-semibold"
                      value={father.name}
                      onChange={(e) => {
                        setFather({
                          ...father,
                          name: e.target.value,
                        });
                      }}
                      style={{ border: "1px dashed white" }}
                    ></input>
                    <input
                      type="file"
                      className="hidden"
                      ref={imgRef}
                      onChange={(e) => handleImageSrc(e)}
                    />
                  </>
                }
              </div>
            </div>
          </div>
                                        }
                                        <div className="w-[232px] h-0.5 bg-black"></div>
                                        <div className="w-px h-[150px] bg-black relative top-[74px]"></div>
                                        </div>
        </div>
    )
}
export  default Father;