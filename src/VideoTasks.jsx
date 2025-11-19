import { Switch } from "@mui/material";
import { Plus, Trash } from "lucide-react";
import { useEffect, useState } from "react";

const VideoTasks = ({
  textColor,
  pageColor,
  reload,
  setShowAddVideo,
  videoArr,
  handleDeleteVideo
}) => {
  const [videoInput, setVideoInput] = useState("Video");
  const [videoEnabled, setVideoEnabled] = useState(false);
  useEffect(()=>{
    const data = localStorage.getItem("videoHeader")
    if(data){
        const parse = JSON.parse(data)
        setVideoEnabled(parse.videoEnabled)
        setVideoInput(parse.videoInput)
    }
  },[])
  useEffect(()=>{
    const videoHeader = {
        videoInput : videoInput,
        videoEnabled :videoEnabled
    }
    if(!reload){
        localStorage.setItem("videoHeader" , JSON.stringify(videoHeader))
    }
  },[videoEnabled ,videoInput])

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
            value={videoInput}
            onChange={(e) => setVideoInput(e.target.value)}
          />
          <h1 className={"h-1 w-16 bg-" + pageColor}></h1>
        </div>
        <div>
          <Switch
            className=""
            checked={videoEnabled}
            onChange={() => {
              setVideoEnabled(!videoEnabled);
            }}
            slotProps={{ input: { "aria-label": "controlled" } }}
          />
          <span className={`text-[16px] font-[Poppins] ${"text-" + textColor}`}>
            Enable
          </span>
        </div>
      </div>
      {videoEnabled && (
        <div className="flex flex-col gap-10">
          <div className="flex flex-col gap-2.5 mt-5">
            <div className="flex flex-wrap gap-12">
              {videoArr.map((video) => (
                <div
                  className=" h-[250px]  min-w-[420px] relative "
                  key={video.id}
                >
                  <iframe
                    width="100%"
                    height="100%"
                    src={video.URL}
                    title="YouTube video player"
                    frameborder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerpolicy="strict-origin-when-cross-origin"
                    allowfullscreen
                  ></iframe>
                  <div className="h-12 w-12 cursor-pointer rounded-full flex items-center justify-center backdrop-blur-[20px] absolute top-3 text-white right-1" onClick={()=>{
                handleDeleteVideo(video.id)
                  }}>
                    <Trash />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div onClick={() => setShowAddVideo(true)}>
            <button
              className={`flex items-center gap-2 px-[30px] py-2.5 cursor-pointer ${
                "bg-" + pageColor
              } ${" text-" + textColor}`}
            >
              <Plus size={20} />
              <span>Add Videos</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default VideoTasks;
