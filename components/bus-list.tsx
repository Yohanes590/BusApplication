import { BusList } from "@/lib/bus";
import { useState, useEffect } from "react";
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
export default function BusCard() {
  const [busJson, setBusJson] = useState<BusType[]>([]);
  useEffect(() => {
    setBusJson(BusList);
  }, []);
  return (
    <>
      <div className="card-container flex justify-center mt-12 gap-6 flex-wrap px-4">
        {busJson.map((bs, index) => {
          return (
            <div
              key={index}
              className="w-[520px] bg-[#dff6ea] rounded-2xl overflow-hidden shadow-md"
            >
              <div className="w-full h-56 overflow-hidden">
                <img
                  className="w-full h-full object-cover rounded-t-2xl"
                  src={bs.bus_picture}
                  alt={`${bs.bus_name} image`}
                />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-extrabold uppercase tracking-tight text-gray-900">
                  {bs.bus_name}
                </h3>

                <p className="mt-3 text-gray-600 text-sm leading-relaxed">
                  {bs.short_description}
                </p>

                <div className="mt-6">
                  <div className="h-1 bg-green-500 rounded-full w-full opacity-80" />
                </div>

                <div className="mt-6 flex items-center justify-between">
                  <button
                    onClick={() =>
                      (window.location.href = "/details/" + bs.bus_id)
                    }
                    className="bg-[#2f7a16] text-white px-5 py-2 rounded-full shadow-sm hover:opacity-95"
                  >
                    Details
                  </button>

                  <div className="text-right">
                    <div className="text-lg font-bold text-gray-900">
                      {bs.birr}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
