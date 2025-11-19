import { ChevronDown, X } from "lucide-react";
import { useState } from "react";

const SideBar = ({
  textColor,
  setSideBar,
  setTextColor,
  setBgColor,
  setPageColor,
}) => {
  const [showColors, setShowColors] = useState(false);
  const [showbgColor, setShowBgColor] = useState(false);
  const [showPageColors, setShowPageColors] = useState(false);
  const tailwindTextColors = [
   "red-500", // Red
    "blue-500", // Blue
    "green-500", // Green
    "yellow-500", // Yellow
    "purple-500", // Purple
    "pink-500", // Pink
    "indigo-500", // Indigo
    "teal-500", // Teal
    "orange-500", // Orange
    "cyan-500", // Cyan
    "lime-500", // Lime
    "amber-500", // Amber
    "emerald-500", // Emerald
    "red-700", // Dark Red
    "blue-700", // Dark Blue
    "green-700", // Dark Green
    "yellow-700", // Dark Yellow
    "purple-700", // Dark Purple
    "pink-700", // Dark Pink
    "indigo-700", // Dark Indigo
    "teal-700", // Dark Teal
    "orange-700", // Dark Orange
    "cyan-700", // Dark Cyan
    "lime-700", // Dark Lime
    "amber-700", // Dark Amber
    "emerald-700", // Dark Emerald
    "violet-700", // Dark Violet
    "fuchsia-700", // Dark Fuchsia
    "rose-700", // Dark Rose
    "sky-700", // Dark Sky
    "gray-700", // Dark Gray
    "slate-700", // Dark Slate
    "zinc-700", // Dark Zinc
    "neutral-700", // Dark Neutral
    "stone-700", // Dark Stone
    "red-800",
  ];
  const tailwindColors = [
    "bg-red-500", // Red
    "bg-blue-500", // Blue
    "bg-green-500", // Green
    "bg-yellow-500", // Yellow
    "bg-purple-500", // Purple
    "bg-pink-500", // Pink
    "bg-indigo-500", // Indigo
    "bg-teal-500", // Teal
    "bg-orange-500", // Orange
    "bg-cyan-500", // Cyan
    "bg-lime-500", // Lime
    "bg-amber-500", // Amber
    "bg-emerald-500", // Emerald
    "bg-red-700", // Dark Red
    "bg-blue-700", // Dark Blue
    "bg-green-700", // Dark Green
    "bg-yellow-700", // Dark Yellow
    "bg-purple-700", // Dark Purple
    "bg-pink-700", // Dark Pink
    "bg-indigo-700", // Dark Indigo
    "bg-teal-700", // Dark Teal
    "bg-orange-700", // Dark Orange
    "bg-cyan-700", // Dark Cyan
    "bg-lime-700", // Dark Lime
    "bg-amber-700", // Dark Amber
    "bg-emerald-700", // Dark Emerald
    "bg-violet-700", // Dark Violet
    "bg-fuchsia-700", // Dark Fuchsia
    "bg-rose-700", // Dark Rose
    "bg-sky-700", // Dark Sky
    "bg-gray-700", // Dark Gray
    "bg-slate-700", // Dark Slate
    "bg-zinc-700", // Dark Zinc
    "bg-neutral-700", // Dark Neutral
    "bg-stone-700", // Dark Stone
    "bg-red-800", // Darker Red
    // Light Green
  ];
  const storeTextColor = (color) => {
    localStorage.setItem("textColor", color);
  };
  const storeBgColor = (color) => {
    localStorage.setItem("bgColor", color);
  };
  const storePageColor = (color) => {
    localStorage.setItem("pageColor", color);
  };
  return (
    <div className=" w-full h-full flex  fixed  top-0 left-0 z-50 sideBar-enter  ">
      <div className=" md:w-[400px] w-[300px] h-full bg-white  p-6 shadow-lg mb-6 overflow-y-scroll ">
        <div className="flex justify-between items-center mb-6">
          <div>
            <div className="flex flex-col gap-2">
              <h2 className="text-[24px] tracking-tighter font-[Spectral]">
                Page Configurations
              </h2>
              <div className="h-0.5 w-[60px]  bg-[rgb(255, 0, 0)]"></div>
            </div>
          </div>
          <X
            className="text-3xl cursor-pointer"
            onClick={() => setSideBar(false)}
          />
        </div>
        <div className="pb-2 pt-3">
          <div
            className="flex justify-between items-center  cursor-pointer"
            onClick={() => setShowPageColors(!showPageColors)}
          >
            <div className={"font-[poppins] text-lg text-" + textColor}>
              Page Color
            </div>
            <ChevronDown
              className={`text-3xl transition-all duration-200 ${
                showPageColors && "rotate-180"
              }`}
            />
          </div>
          {showPageColors && (
            <div className="drawer bg-white">
              <h4 className={"pb-2 text-[14px] text-" + textColor}>
                Select Page color
              </h4>
              <div className="flex justify-center items-center gap-2 py-1 flex-wrap transition-all duration-200 max-h-60 overflow-hidden ">
                {tailwindTextColors.map((color) => (
                  <div
                    key={color}
                    className={"w-8 h-8 rounded-full bg-" + color}
                    onClick={() => {
                      setPageColor(color);
                      storePageColor(color);
                      setShowPageColors(false);
                    }}
                  ></div>
                ))}
              </div>
            </div>
          )}
          <div className="border-b border-black my-2"></div>
        </div>

        <div className="pb-2 pt-3">
          <div
            className="flex justify-between items-center  cursor-pointer"
            onClick={() => setShowColors(!showColors)}
          >
            <div className={"font-[poppins] text-lg text-" + textColor}>
              Text Color
            </div>
            <ChevronDown
              className={`text-3xl transition-all duration-200 ${
                showColors && "rotate-180"
              }`}
            />
          </div>
          {showColors && (
            <div className="drawer bg-white">
              <h4 className={"pb-2 text-[14px] text-" + textColor}>
                Select Text color
              </h4>
              <div className="flex justify-center items-center gap-2 py-1 flex-wrap transition-all duration-200 max-h-60 overflow-hidden ">
                {tailwindTextColors.map((color) => (
                  <div
                    key={color}
                    className={"w-8 h-8 rounded-full bg-" + color}
                    onClick={() => {
                      setTextColor(color);
                      storeTextColor(color);
                      setShowColors(false);
                    }}
                  ></div>
                ))}
              </div>
            </div>
          )}
          <div className="border-b border-black my-2"></div>
        </div>

        <div className="pb-2 pt-3">
          <div
            className="flex justify-between items-center  cursor-pointer "
            onClick={() => setShowBgColor(!showbgColor)}
          >
            <div className={"font-[poppins] text-lg text-" + textColor}>
              Background Color
            </div>
            <ChevronDown
              className={`text-3xl transition-all duration-200 ${
                showbgColor && "rotate-180"
              }`}
            />
          </div>
          {showbgColor && (
            <div className="drawer">
              <h4 className={"pb-2 text-[14px] text-" + textColor}>
                Select Background color
              </h4>
              <div className="flex justify-center items-center gap-2 py-1 flex-wrap transition-all duration-200 max-h-60 overflow-hidden ">
                {tailwindColors.map((color) => (
                  <div
                    key={color}
                    className={"w-8 h-8 rounded-full " + color}
                    onClick={() => {
                      setBgColor(color);
                      storeBgColor(color);
                      setShowBgColor(false);
                    }}
                  ></div>
                ))}
              </div>
            </div>
          )}
          <div className="border-b border-black my-2"></div>
        </div>
      </div>
      <div
        className="w-[900px] max-h-screen "
        onClick={() => setSideBar(false)}
      ></div>
    </div>
  );
};
export default SideBar;
