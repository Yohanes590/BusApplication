"use client";
import Profile from "@/components/profile";
import { Number } from "@/lib/lib";
import { useState, useEffect } from "react";
import { PiSteeringWheelBold } from "react-icons/pi";
import { ArrowLeftRightIcon } from "lucide-react";
import Link from "next/link";
export default function ChooseSeat() {
  const [eachButton, setButton] = useState<number[]>([]);
  const [selectedNumbers, setSelectedNumbers] = useState<number[]>([]);

  useEffect(() => {
    setButton(Number);
  }, []);

  const selectHand = (num: number) => {
    if (selectedNumbers.includes(num)) {
      // Remove if already selected
      setSelectedNumbers(selectedNumbers.filter((n) => n !== num));
    } else {
      // Add if not selected
      setSelectedNumbers([...selectedNumbers, num]);
    }
  };

  return (
    <>
      <Profile />
      <div className="choose-content">
        <div className="choose-header pl-[40px] pt-[10px]">
          <h1 className="text-[25px] font-bold">Choose seat</h1>
          <p>Lorem ipsum dolor sit amet, consectetur</p>
        </div>
      </div>

      <center>
        <div className="each-button-container mt-[20px] w-[300px] shadow-[0px_0px_10px] p-[20px] rounded-[10px] shadow-[#0000002f] ">
          <div className="wheal-part flex justify-between items-center mb-[20px]">
            <PiSteeringWheelBold size={40} />
            <ArrowLeftRightIcon />
          </div>
          <div className="looped-part grid grid-cols-4 gap-x-4 gap-y-3">
            {eachButton.map((items, index) => {
              return (
                <div
                  key={index}
                  onClick={() => selectHand(items)}
                  className={`each-small w-[50px] h-[50px] flex justify-center items-center text-white rounded-[10px] cursor-pointer ${
                    selectedNumbers.includes(items)
                      ? "bg-blue-700"
                      : "bg-green-700"
                  }`}
                >
                  {items}
                </div>
              );
            })}
          </div>
        </div>
        <Link href="http://localhost:3000/details/100001/choose-seat/basic-info">
          <button className="w-[300px] mt-[20px] cursor-pointer rounded-[10px] text-white h-[50px] mb-[50px] bg-green-700">
            Next Process
          </button>
        </Link>
      </center>
    </>
  );
}
