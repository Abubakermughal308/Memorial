import { DatePicker } from "@mui/x-date-pickers";
import {
  BookOpenText,
  BookUser,
  BrickWall,
  CalendarDays,
  Folder,
  GitFork,
  Image,
  Images,
  Landmark,
  LocationEdit,
  MapPinHouse,
  MoveRight,
  Plus,
  SlidersHorizontal,
  SquareArrowOutUpLeft,
  SquareArrowOutUpRight,
  Star,
  Trash,
  Video,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import SideBar from "./SideBar";
import { Switch } from "@mui/material";
import Gallery from "./Gallery";
import Favourite from "./Favourite";
import VideoTasks from "./VideoTasks";
import MyStory from "./MyStory";
import MemoryWall from "./MemoryWall";
import TimeLine from "./TimeLine";
import FamilyTree from "./FamilyTree/FamilyTree";

const MainPage = () => {
  const [reload, setReload] = useState(true);
  const [bannerImg, setBannerImg] = useState(
    "https://cdn.pixabay.com/photo/2015/10/29/14/39/web-1012469_1280.jpg"
  );
  const [userImg, setUserImg] = useState(
    "https://cdn.pixabay.com/photo/2015/10/29/14/39/web-1012469_1280.jpg"
  );
  const [textColor, setTextColor] = useState("");
  const [bgColor, setBgColor] = useState("");
  const [pageColor, setPageColor] = useState("");
  const [showAddVideo, setShowAddVideo] = useState(false);
  const [showAddMemory, setShowAddMemory] = useState(false);
  const [fName, setFName] = useState("");
  const [mName, setMName] = useState("");
  const [lName, setLName] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [sideBar, setSideBar] = useState(false);
  const [videoArr, setVideoArr] = useState([]);
  const [memoryData, setMemoryData] = useState([]);
  const [memoryImages, setMemoryImages] = useState([]);

  const bannerRef = useRef(null);
  const userImgRef = useRef(null);
  const videoRef = useRef("");
  const memoryName = useRef("");
  const memoryEmail = useRef("");
  const memoryMessage = useRef("");
  const memoryWallImgRef = useRef(null);

  console.log("textColor", textColor);
  console.log("pageColor", pageColor);
  console.log("bgColor", bgColor);
  const d = new Date();
  console.log(d.toDateString()); // Example: Sat Nov 15 2025

  const Tasks = [
    {
      id: 1,
      title: <h1 className={"text-" + textColor}> My Story</h1>,

      icon: <BookOpenText className={"text-" + pageColor} />,
    },
    {
      id: 2,
      title: <h1 className={"text-" + textColor}>Favurite</h1>,
      icon: <Star className={"text-" + pageColor} />,
    },
    {
      id: 3,
      title: <h1 className={"text-" + textColor}>TimeLine</h1>,
      icon: <GitFork className={"text-" + pageColor} />,
    },
    {
      id: 4,
      title: <h1 className={"text-" + textColor}>Gallery</h1>,
      icon: <Images className={"text-" + pageColor} />,
    },
    {
      id: 5,
      title: <h1 className={"text-" + textColor}>Family Tree</h1>,
      icon: <Landmark className={"text-" + pageColor} />,
    },
    {
      id: 6,
      title: <h1 className={"text-" + textColor}>Videos</h1>,
      icon: <Video className={"text-" + pageColor} />,
    },
    {
      id: 7,
      title: <h1 className={"text-" + textColor}> Memory Wall</h1>,
      icon: <BrickWall className={"text-" + pageColor} />,
    },
  ];

  useEffect(() => {
    setReload(false);
    handleStoredBanner();
    handleStoredUserData();
    handleStoredTextColor();
    handleStoredBgColor();
    handleStoredPageColor();
    const videoArray = localStorage.getItem("videoArr");
    if (videoArray) {
      setVideoArr(JSON.parse(videoArray));
    }
    const storedMemoryData = localStorage.getItem("memoryData");
    if (storedMemoryData) {
      setMemoryData(JSON.parse(storedMemoryData));
    }
  }, []);

  useEffect(() => {
    if (!reload) {
      const userData = {
        userImg: userImg,
        fName: fName,
        mName: mName,
        lName: lName,
        birthDate: birthDate,
        expiryDate: expiryDate,
      };
      localStorage.setItem("UserData", JSON.stringify(userData));
    }
  }, [userImg, fName, mName, lName, birthDate, expiryDate]);
  useEffect(() => {
    storeVideoArr();
  }, [videoArr]);

  const changeBanner = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result;
        setBannerImg(base64String);
        localStorage.setItem("bannerImage", base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleStoredBanner = () => {
    const storedBanner = localStorage.getItem("bannerImage");
    if (storedBanner) {
      setBannerImg(storedBanner);
    }
  };

  const changeUserImg = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result;
        setUserImg(base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleStoredUserData = () => {
    const storedUserData = localStorage.getItem("UserData");
    if (storedUserData) {
      try {
        const parsedData = JSON.parse(storedUserData);
        if (parsedData.userImg) setUserImg(parsedData.userImg);
        if (parsedData.fName) setFName(parsedData.fName);
        if (parsedData.mName) setMName(parsedData.mName);
        if (parsedData.lName) setLName(parsedData.lName);
        if (parsedData.birthDate) setBirthDate(parsedData.birthDate);
        if (parsedData.expiryDate) setExpiryDate(parsedData.expiryDate);
      } catch (error) {
        console.error("Error parsing stored user data:", error);
      }
    }
  };
  const handleStoredTextColor = () => {
    const storedTextCol = localStorage.getItem("textColor");
    setTextColor(storedTextCol);
    // console.log(storedTextCol);
  };
  const handleStoredBgColor = () => {
    const bgColor = localStorage.getItem("bgColor");
    if (bgColor) {
      setBgColor(bgColor);
    }
  };
  const handleStoredPageColor = () => {
    const pageColor = localStorage.getItem("pageColor");
    setPageColor(pageColor);
  };
  const handleDeleteVideo = (id) => {
    const updatedArr = videoArr.filter((V) => V.id !== id);
    setVideoArr(updatedArr);
    console.log("del video");
  };

  const handleAddVideo = () => {
    const videoUrl = videoRef.current.value.trim();
    if (!videoUrl) {
      alert("Please enter URL");
      return;
    }
    const newTask = {
      id: Date.now(),
      URL: videoUrl,
    };
    setVideoArr([...videoArr, newTask]);

    setShowAddVideo(false);
    videoRef.current.value = "";
  };
  const storeVideoArr = () => {
    if (!reload) {
      localStorage.setItem("videoArr", JSON.stringify(videoArr));
    }
  };

  const handleAddMemoryWall = () => {
    const newMemoryWall = {
      id: Date.now() * 10,
      name: memoryName.current.value,
      email: memoryEmail.current.value,
      message: memoryMessage.current.value,
      images: memoryImages,
    };

    if (
      memoryName.current.value &&
      memoryEmail.current.value &&
      memoryMessage.current.value
    ) {
      setMemoryData([...memoryData, newMemoryWall]);
      setShowAddMemory(false);
      setMemoryImages([]);
    } else {
      const a = "please fill all the fields";
      alert(a);
    }
  };
  const handleAddMemoryWallImages = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result;
        const newMemoryImg = {
          id: Date.now(),
          src: base64String,
        };
        setMemoryImages([...memoryImages, newMemoryImg]);
      };
      reader.readAsDataURL(file);
    }
  };
  const handleMemoryWallImageRef = () => {
    if (memoryWallImgRef.current) {
      memoryWallImgRef.current.click();
    }
  };
  const handleDeleteMemoryData = (id) =>
    setMemoryData(memoryData.filter((f) => f.id !== id));

  return (
    <div className={`${bgColor} w-full min-h-screen`}>
      {showAddVideo && (
        <div className=" w-full h-screen fixed flex justify-center items-center z-50 backdrop-blur-xs">
          <div className="w-[800px] h-[330px] bg-white popUp-screen ">
            <div className="flex items-center justify-between p-4 border-b border-[rgb(222, 226, 230)]">
              <h1 className={"text-[24px] font-[spectral] text-" + textColor}>
                Add a Video
              </h1>
              <div
                className="text-2xl cursor-pointer text-gray-600"
                onClick={() => setShowAddVideo(false)}
              >
                <X />
              </div>
            </div>
            <div className="mt-5 px-6 flex flex-col border-b border-[rgb(222, 226, 230)]">
              <span className="mb-2 font-[Poppins]">Video URL</span>
              <input
                type="text"
                className="py-3 px-3 mb-4 bg-gray-100"
                ref={videoRef}
                placeholder="Enter the Address of your Video"
              />
              <span className="mb-3">
                The format should be like
                https://www.youtube.com/watch?v=JGwWNGJdvx8
              </span>
            </div>
            <div className="flex justify-end mt-3 px-6">
              <button
                className={`${
                  "bg-" + pageColor
                } cursor-pointer px-6 py-2.5 mb-5 ${"text-" + textColor} `}
                onClick={handleAddVideo}
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
      {showAddMemory && (
        <div className=" w-full h-screen fixed flex justify-center items-center z-50 backdrop-blur-xs">
          <div className="p-4 bg-white popUp-screen w-[800px] ">
            <div
              className={
                "flex justify-between items-center p-4 text-[24px] border-b  border-gray-300 text-" +
                textColor
              }
            >
              <h4 className={"font-bold font-[Poppins] text-" + pageColor}>
                Contribute
              </h4>
              <div
                className="text-2xl cursor-pointer text-gray-600"
                onClick={() => setShowAddMemory(!showAddMemory)}
              >
                <X />
              </div>
            </div>
            <div className="p-4">
              <form
                className={
                  "flex flex-col gap-4 border-b border-gray-300 text-" +
                  pageColor
                }
                onSubmit={(e) => e.preventDefault()}
              >
                <div className="flex items-center gap-3">
                  <div className="flex flex-col w-full gap-2.5">
                    <label
                      className={"font-bold font-[Poppins] text-" + pageColor}
                    >
                      Your Name
                    </label>
                    <input
                      type="text"
                      className={`px-3 py-1.5 outline-none rounded-md border ${
                        " border-" + pageColor
                      }`}
                      placeholder="Enter Your Name"
                      ref={memoryName}
                    ></input>
                  </div>
                  <div className="flex flex-col w-full gap-2.5">
                    <label
                      className={"font-bold font-[Poppins] text-" + pageColor}
                    >
                      Your Email
                    </label>
                    <input
                      type="text"
                      className={`px-3 py-1.5 outline-none rounded-md border ${
                        " border-" + pageColor
                      }`}
                      placeholder="Enter Your Email"
                      ref={memoryEmail}
                    ></input>
                  </div>
                </div>
                <div
                  className={
                    "flex flex-col items-start gap-2.5 w-full  text-" +
                    pageColor
                  }
                >
                  <label
                    className={"font-bold font-[Poppins] text-" + pageColor}
                  >
                    Your Message
                  </label>
                  <textarea
                    name="text"
                    rows={4}
                    placeholder="Enter Your Message "
                    className={`w-full px-3 py-1.5 outline-none rounded-md border ${
                      "border-" + pageColor
                    }`}
                    ref={memoryMessage}
                  ></textarea>
                </div>
                <div className="flex flex-col w-full gap-2.5">
                  <label class="font-bold font-[Poppins]">Your Images</label>
                  <div className="flex gap-3 items-center flex-wrap">
                    {memoryImages.map((img) => (
                      <div
                        className="h-[100px]  w-[150px] relative"
                        key={img.id}
                      >
                        <img
                          className="w-full h-full"
                          src={img.src}
                          alt="img"
                        />
                        <div
                          className="absolute top-1 rounded-md cursor-pointer right-1 bg-white px-0.5 py-[3px] text-xl"
                          onClick={(id) => {
                            setMemoryImages(
                              memoryImages.filter((f) => f.id !== img.id)
                            );
                          }}
                        >
                          <Trash />
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="">
                    <button
                      className={`${
                        "bg-" + pageColor
                      }   px-6 cursor-pointer py-2.5 mb-4 flex justify-center items-center gap-2 `}
                      onClick={handleMemoryWallImageRef}
                    >
                      <span className={`${"text-" + textColor}`}>
                        Add Images
                      </span>
                      <div className={`${"text-" + textColor}`}>
                        <MoveRight />
                      </div>
                    </button>
                    <input
                      type="file"
                      name=""
                      className="hidden"
                      onChange={(e) => {
                        handleAddMemoryWallImages(e);
                      }}
                      ref={memoryWallImgRef}
                      id=""
                    />
                  </div>
                </div>
              </form>
              <div className="flex justify-end my-3">
                <div className="flex gap-2">
                  <button
                    class="py-2.5 px-6 border border-black cursor-pointer"
                    onClick={() => setShowAddMemory(!showAddMemory)}
                  >
                    Cancel
                  </button>
                  <button
                    class={`py-2.5 px-6 font-[Poppins] ${
                      "text-" + textColor
                    } cursor-pointer  ${"bg-" + pageColor}`}
                    onClick={handleAddMemoryWall}
                  >
                    Submit
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      {sideBar && (
        <SideBar
          textColor={textColor}
          setSideBar={setSideBar}
          setTextColor={setTextColor}
          setBgColor={setBgColor}
          setPageColor={setPageColor}
        />
      )}
      <div className={`relative w-full `}>
        <img
          className="w-full h-[200px] md:h-[400px] object-cover "
          src={bannerImg}
          alt="Banner"
        />
        <div className="absolute left-5 right-5 top-0 z-40 flex justify-between p-4">
          <input
            type="file"
            className="hidden"
            onChange={changeBanner}
            ref={bannerRef}
          />
          <button
            className={`px-3 py-[5px] flex justify-center  gap-1 items-center text-[13px] cursor-pointer ${
              "bg-" + pageColor
            } font-[poppins] fixed
             text-${textColor}`}
            onClick={() => setSideBar(true)}
          >
            <SlidersHorizontal height={"1em"} />
            Page Settings
          </button>
          <button
            className={`px-3 py-[5px] text-[13px] cursor-pointer flex justify-center gap-1 items-center font-[poppins] right-0 absolute ${
              "bg-" + pageColor
            } text-${textColor}`}
            onClick={() => bannerRef.current.click()}
          >
            <Image height={"1em"} width={"1em"} />
            Change Image
          </button>
        </div>
      </div>
      <div className="md:flex  items-center justify-center mt-[30px] gap-4 z-10 bottom-16 relative ">
       
        <div className="relative">
          <img
            className="w-[290px] aspect-square object-cover  shadow-2xl border-white  border-[5px]"
            src={userImg}
            alt="User"
          />
          <button
            className={`px-3 py-[5px] absolute bottom-2 right-2 flex justify-center gap-1 items-center text-[13px] cursor-pointer font-[poppins] ${
              "bg-" + pageColor
            }  text-${textColor}`}
            onClick={() => userImgRef.current.click()}
          >
            <Image height={"1em"} width={"1em"} />
            Change Image
          </button>
           <input
          type="file"
          className="hidden"
          onChange={changeUserImg}
          ref={userImgRef}
        />
        </div>
        <div className=" flex flex-col relative top-11  max-md:top-0 max-md:items-center h-[200px]">
          <div className="flex gap-2.5">
            <input
              type="text"
              placeholder="F Name"
              className={` input-heading text-[40px] bg-transparent  outline-none py-[5px] px-[15px] w-[173px] max-md:w-[100px] max-md:text-[20px] border-dashed border   text-${textColor}`}
              value={fName}
              onChange={(e) => setFName(e.target.value)}
            />
            <input
              type="text"
              placeholder="M Name"
              className={` input-heading text-[40px] bg-transparent  outline-none py-[5px] px-[15px] w-[173px] max-md:w-[100px] max-md:text-[20px] border-dashed border text-${textColor}`}
              value={mName}
              onChange={(e) => setMName(e.target.value)}
            />
            <input
              type="text"
              placeholder="L Name"
              className={` input-heading text-[40px] bg-transparent  outline-none py-[5px] px-[15px] w-[173px] max-md:w-[100px] max-md:text-[20px] border-dashed border text-${textColor}`}
              value={lName}
              onChange={(e) => setLName(e.target.value)}
            />
          </div>
          <div className="my-2 flex gap-2.5 items-center">
            <CalendarDays className={"text-" + pageColor} />
            <input
              type="date"
              name=""
              className={` input-heading outline-none p-4 border border-dashed   bg-transparent text-${textColor}`}
              id=""
              placeholder="Date of Birth"
              value={birthDate}
              onChange={(e) => setBirthDate(e.target.value)}
            />
            <input
              type="date"
              placeholder="Date of expiry"
              className={` input-heading  p-4 border border-dashed outline-none   bg-transparent text-${textColor}`}
              value={expiryDate}
              onChange={(e) => setExpiryDate(e.target.value)}
            />
          </div>
          <div className="flex gap-2.5 items-center justify-start ">
            <MapPinHouse className={"text-" + pageColor} />
            <input
              type="text"
              placeholder="Location"
              className={` input-heading  bg-transparent  border border-[rgb(222, 226, 230)] w-[470px] py-1.5 px-3 outline-none max-md:w-[200px] text-${textColor}`}
            />
          </div>
        </div>
      </div>
      <div className={"py-[13px] md:px-[178px] shadow-lg  mt-16"}>
        <div className=" flex justify-center items-center gap-5 overflow-x-auto md:overflow-visible whitespace-nowrap">
          {Tasks.map((task) => {
            return (
              <div
                key={task.id}
                className={`flex items-center py-2.5 px-2.5 gap-[5px] cursor-pointer font-[poppins] `}
              >
                <div>{task.icon}</div>
                <span>{task.title}</span>
              </div>
            );
          })}
        </div>
      </div>
      <div className="px-52 max-lg:px-10 max-sm:px-0 ">
        <Gallery textColor={textColor} pageColor={pageColor} reload={reload} />
        <Favourite
          textColor={textColor}
          pageColor={pageColor}
          reload={reload}
        />
        <VideoTasks
          textColor={textColor}
          pageColor={pageColor}
          reload={reload}
          handleDeleteVideo={handleDeleteVideo}
          videoArr={videoArr}
          setShowAddVideo={setShowAddVideo}
        />
        <MyStory textColor={textColor} pageColor={pageColor} reload={reload} />
        <MemoryWall
          textColor={textColor}
          pageColor={pageColor}
          reload={reload}
          memoryData={memoryData}
          handleDeleteMemoryData={handleDeleteMemoryData}
          showAddMemory={showAddMemory}
          setShowAddMemory={setShowAddMemory}
        />
        <TimeLine textColor={textColor} pageColor={pageColor} reload={reload} />
        <FamilyTree
          textColor={textColor}
          pageColor={pageColor}
          reload={reload}
          userImg={userImg}
        />
        <div className="flex justify-center items-center">
          <div className="flex flex-col">
            <p>
              Made By{" "}
              <span
                class={"italic underline font-bold text-" +pageColor}
               
              >
               Abubaker Mughal
              </span>
            </p>
            <div class="mt-2">
              <a href="/live-page" target="_main" data-discover="true">
                <button
                  class={`${"bg-"+pageColor} ${" text-"+textColor} flex items-center gap-2 px-6 py-2.5`}
                  style={{fontFamily: "Poppins"}}
                >
                  <SquareArrowOutUpRight/>
                  Veiw Live Page
                </button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainPage;
