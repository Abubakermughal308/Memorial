import { Switch } from "@mui/material";
import { LocateFixedIcon, MapPin, Plus, Trash } from "lucide-react";
import { useState } from "react";

const TimeLine = ({ pageColor, textColor }) => {
  const [name, setName] = useState("Timeline");
  const [timelineEnabled, setTimelineEnabled] = useState(false);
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
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <h1 className={"h-1 w-16 bg-" + pageColor}></h1>
        </div>
        <div>
          <Switch
            className=""
            checked={timelineEnabled}
            onChange={() => {
              setTimelineEnabled(!timelineEnabled);
            }}
            slotProps={{ input: { "aria-label": "controlled" } }}
          />
          <span className={`text-[16px] font-[Poppins] ${"text-" + textColor}`}>
            Enable
          </span>
        </div>
      </div>
     {timelineEnabled &&  <>
      <div className="md:flex gap-3">
        <div class="hidden max-md:inline max-md:h-5 max-md:mt-10 max-md:w-5 max-md:rounded-full"></div>
        <div className="flex gap-4 mt-10 max-md:flex-col max-md:w-full">
          <div class="flex flex-col gap-2">
            <div>
              <select
                className={`cursor-pointer px-3 py-1.5 text-[22px] w-[95px] border border-[rgb(222, 226, 230)] outline-none max-md:w-full ${"text-" +pageColor}`}
              >
                <option value="1990">1990</option>
                <option value="1991">1991</option>
                <option value="1992">1992</option>
                <option value="1993">1993</option>
                <option value="1994">1994</option>
                <option value="1995">1995</option>
                <option value="1996">1996</option>
                <option value="1997">1997</option>
                <option value="1998">1998</option>
                <option value="1999">1999</option>
                <option value="2000">2000</option>
                <option value="2001">2001</option>
                <option value="2002">2002</option>
                <option value="2003">2003</option>
                <option value="2004">2004</option>
                <option value="2005">2005</option>
                <option value="2006">2006</option>
                <option value="2007">2007</option>
                <option value="2008">2008</option>
                <option value="2009">2009</option>
                <option value="2010">2010</option>
                <option value="2011">2011</option>
                <option value="2012">2012</option>
                <option value="2013">2013</option>
                <option value="2014">2014</option>
                <option value="2015">2015</option>
                <option value="2016">2016</option>
                <option value="2017">2017</option>
                <option value="2018">2018</option>
                <option value="2019">2019</option>
                <option value="2020">2020</option>
                <option value="2021">2021</option>
                <option value="2022">2022</option>
                <option value="2023">2023</option>
                <option value="2024">2024</option>
                <option value="2025">2025</option>
              </select>
            </div>
            <div>
              <select className={`cursor-pointer px-3 py-1.5 text-[14px] w-[95px] border border-[rgb(222, 226, 230)] outline-none max-md:w-full  ${"text-" +pageColor}`}>
                <option value="January">January</option>
                <option value="Febuary">Febuary</option>
                <option value="March">March</option>
                <option value="April">April</option>
                <option value="May">May</option>
                <option value="June">June</option>
                <option value="July">July</option>
                <option value="August">August</option>
                <option value="September">September</option>
                <option value="October">October</option>
                <option value="November">November</option>
                <option value="December">December</option>
              </select>
            </div>
            <div>
              <select className={`cursor-pointer px-3 py-1.5 text-[14px] w-[95px] border border-[rgb(222, 226, 230)] outline-none max-md:w-full  ${"text-" +pageColor}`}>
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
                <option value="6">6</option>
                <option value="7">7</option>
                <option value="8">8</option>
                <option value="9">9</option>
                <option value="10">10</option>
                <option value="11">11</option>
                <option value="12">12</option>
                <option value="13">13</option>
                <option value="14">14</option>
                <option value="15">15</option>
                <option value="16">16</option>
                <option value="17">17</option>
                <option value="18">18</option>
                <option value="19">19</option>
                <option value="20">20</option>
                <option value="21">21</option>
                <option value="22">22</option>
                <option value="23">23</option>
                <option value="24">24</option>
                <option value="25">25</option>
                <option value="26">26</option>
                <option value="27">27</option>
                <option value="28">28</option>
                <option value="29">29</option>
                <option value="30">30</option>
                <option value="31">31</option>
              </select>
            </div>
          </div>
          <div className="mt-2 max-md:hidden">
            <div className={"w-5 h-5 rounded-full  border-[5px]  border-"+pageColor}></div>
          </div>
          <div class="flex flex-col gap-3">
            <div>
                <input type="text" placeholder="Title" className={`timeline-inputs outline-none text-[22px] bg-transparent max-md:w-full ${"text-"+pageColor}`} value="" />
                </div>
                <div class="flex gap-1 items-center">
                    <MapPin/>
                    <input type="text" placeholder="Location" className={`timeline-inputs outline-none w-full text-[16px] bg-transparent `} value=""  />
                    </div>
                    <div className={`h-10 w-10 flex justify-center items-center rounded-md cursor-pointer ${"bg-" + pageColor}`} >
                        <Trash/>
                       </div>
                       </div>
        </div>
      </div>
      <button
        className={`${
          "bg-" + pageColor
        } py-2.5 font-[Poppins] cursor-pointer  px-6 flex items-center gap-2 mt-20 ${
          "text-" + textColor
        }`}
      >
        <Plus />
        <h5>Add More Timeline</h5>
      </button>
     </>}
    </div>
  );
};
export default TimeLine;
