"use client";
import { RouteTags } from "@/lib/route-object";
import { useEffect, useState } from "react";
import BusCard from "./bus-list";
type RouteTagType = {
  tag_name: string;
};
export default function SearchBar() {
  const [Tags, setTags] = useState<RouteTagType[]>([]);
  useEffect(() => {
    setTags(RouteTags);
  }, []);
  return (
    <>
      <div className="search-bar-container">
        <div className="search-header pl-[40px]">
          <h1 className="text-[30px] font-bold">Explore Buses</h1>
          <p>Lorem ipsum dolor sit amet, consectetur</p>
        </div>

        <div className="search-bar-box flex mt-[20px] justify-center items-center">
          <div className="input-box overflow-hidden rounded-[20px] bg-[#EAEAEA] h-[50px] flex items-center w-[90%]">
            <input
              type="text"
              className="outline-none w-[95%] pl-[20px]"
              placeholder="Location, Place, Routes"
            />
            <button className="bg-green-700 cursor-pointer text-white rounded-[20px] h-[50px] w-[150px] ">
              Search
            </button>
          </div>
        </div>

        <div className="routes-tag flex gap-3 mt-[20px] w-full justify-start md:justify-center overflow-x-auto px-3">
          {Tags.map((tgNg, index) => {
            return (
              <div
                key={index}
                className="p-[10px] rounded-[10px] h-[40px] cursor-pointer text-[#4e4e4e] bg-[#EAEAEA] flex-shrink-0"
              >
                {tgNg.tag_name}
              </div>
            );
          })}
        </div>
      </div>

      <BusCard />
    </>
  );
}
