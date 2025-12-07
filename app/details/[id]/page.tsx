"use client";
import { useParams } from "next/navigation";
import { BusList } from "@/lib/bus";
import { useEffect, useState } from "react";
import Profile from "@/components/profile";
type BusType = {
  bus_id: string;
  bus_name: string;
  driver_name: string;
  bus_picture: string;
  bus_status: string;
  bus_direction: string;
  time_take: string;
  birr: string;
  short_description: string;
};
export default function Details() {
  const [busInfo, setInfo] = useState<BusType[]>([]);
  const { id } = useParams();
  const bus = busInfo.find((item) => item.bus_id == id);

  useEffect(() => {
    setInfo(BusList);
  }, []);
  return (
    <>
      <Profile />
      <div className="details-content">
        <div className="details-header pl-[40px] pt-[10px]">
          <h1 className="text-[25px] font-bold">Details</h1>
          <p>Lorem ipsum dolor sit amet, consectetur</p>
        </div>

        <div className="flex-details flex flex-wrap pr-[20px] pb-[20px] justify-center gap-10 items-center mt-[20px] rounded-[10px] ml-[20px]">
          <div className="image-details w-[500px]">
            <img className="w-[500px]" src={bus?.bus_picture} />
          </div>
          <div className="text-content w-[500px]">
            <h1 className="font-bold text-[#414141e3] text-[40px]">
              {bus?.bus_name}
            </h1>
            <p>{bus?.short_description}</p>
            <div className="line h-[4px] w-[100%] rounded-[10px] bg-green-500 mt-[20px]"></div>
            <div className="two-container flex justify-between mt-[20px] items-center">
              <div className="tow-flex">
                <p>{bus?.driver_name}</p>
                <p>{bus?.time_take}</p>
              </div>

              <div className="tow-flex">
                <p>{bus?.bus_status}</p>
                <p>{bus?.birr}</p>
              </div>
            </div>

            <button
              onClick={() =>
                (window.location.href = "/details/100001/choose-seat/")
              }
              className="w-[100%] mt-[20px] cursor-pointer rounded-[10px] text-white h-[40px] bg-green-700"
            >
              Choose Sit
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
