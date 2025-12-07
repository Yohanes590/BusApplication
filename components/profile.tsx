"use client";
import { Menu, UserIcon } from "lucide-react";
export default function Profile() {
  return (
    <>
      <div className="profile-flex-container flex p-10 justify-between items-center">
        <div className="icon text-green-700">
          <Menu size={35} className="cursor-pointer" />
        </div>
        <div className="profile-pic flex justify-center items-center w-[50px] h-[50px] bg-[#EBEBEB] cursor-pointer  rounded-[50%]">
          <UserIcon />
        </div>
      </div>
    </>
  );
}
