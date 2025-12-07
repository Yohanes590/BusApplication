"use client";
import Profile from "@/components/profile";
import Link from "next/link";
export default function BusBookingForm() {
  return (
    <>
      <Profile />
      <div className="choose-content">
        <div className="choose-header pl-[40px] pt-[10px]">
          <h1 className="text-[25px] font-bold">Fill Your Basic Info</h1>
          <p>Lorem ipsum dolor sit amet, consectetur</p>
        </div>
      </div>
      <div className=" flex justify-center items-center p-5">
        <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-6">
          {/* Header */}
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-gray-800">Bus Station</h1>
            <p className="text-gray-500 mt-1 uppercase">ADDIS ABEBA LAMBERET</p>
          </div>
          <div className="form">
            <input
              type="text"
              placeholder="First Name"
              className="bg-[#F5F5F5] mt-[10px] h-[50px] w-[98%] pl-[20px] outline-none rounded-[10px]"
            />
            <input
              type="text"
              placeholder="Middle Name"
              className="bg-[#F5F5F5] mt-[10px] h-[50px] w-[98%] pl-[20px] outline-none rounded-[10px]"
            />
            <input
              type="text"
              placeholder="Last Name"
              className="bg-[#F5F5F5] mt-[10px] h-[50px] w-[98%] pl-[20px] outline-none rounded-[10px]"
            />
            <input
              type="text"
              placeholder="Mekele-AddisAbeba"
              className="bg-[#F5F5F5] mt-[10px] h-[50px] w-[100%] pl-[20px] outline-none rounded-[10px]"
              disabled={true}
            />
            <input
              type="text"
              placeholder="Phone number"
              className="bg-[#F5F5F5] mt-[10px] h-[50px] w-[100%] pl-[20px] outline-none rounded-[10px]"
            />
            <input
              type="text"
              placeholder="Fayda number"
              className="bg-[#F5F5F5] mt-[10px] h-[50px] w-[100%] pl-[20px] outline-none rounded-[10px]"
            />
            <div className="two-flex flex gap-2">
              <input
                type="text"
                placeholder="2:00-4:00"
                className="bg-[#F5F5F5] mt-[10px] h-[50px] w-[100%] pl-[20px] outline-none rounded-[10px]"
                disabled
              />
              <button className="bg-green-600 text-white mt-[10px] h-[50px] w-[100%] outline-none rounded-[10px]">
                price 570ETB
              </button>
            </div>
            <Link href="/details/100001/choose-seat/basic-info/confirm">
              <button className="w-[300px] mt-[20px] cursor-pointer rounded-[10px] text-white h-[50px] mb-[30px] bg-green-700">
                Buy Ticket
              </button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
