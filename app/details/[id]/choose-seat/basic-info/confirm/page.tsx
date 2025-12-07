"use client";
import Profile from "@/components/profile";

export default function ConfirmPage() {
  return (
    <>
      <Profile />
      <div className="choose-content px-4 md:px-10">
        {/* Header */}
        <div className="choose-header pt-6 text-center">
          <h1 className="text-3xl font-bold text-gray-800">
            Ticket Confirmation
          </h1>
          <p className="text-gray-500 mt-1">Review your booking details</p>
        </div>

        {/* Confirmation Card */}
        <div className="confirm-container mx-auto mt-6 w-full max-w-3xl rounded-2xl shadow-lg overflow-hidden border border-green-200 bg-white">
          {/* Main Info Highlighted */}
          <div className="bg-green-50 px-6 py-6 border-b border-green-200">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              Adane Teka Gebre
            </h2>
            <p className="text-gray-600 mb-1">Phone No: 09-10-65-21-12</p>
            <p className="text-gray-600 mb-1">
              Fayda Number: 009838826786682797
            </p>
            <p className="text-gray-600 font-medium mt-3">
              Location: From Adama - Addis Abeba
            </p>
            <p className="text-green-700 font-semibold text-lg mt-1">
              Total Price: 576.09 ETB
            </p>
          </div>

          {/* Trip Details */}
          <div className="px-6 py-6 grid grid-cols-1 md:grid-cols-2 gap-6 border-b border-green-200">
            <div className="space-y-3">
              <p className="text-gray-600 font-medium">Station Branch</p>
              <p className="text-gray-800">ADDIS ABEBA, LAMBERET</p>

              <p className="text-gray-600 font-medium mt-2">Driver Name</p>
              <p className="text-gray-800">Kebede Kassaw</p>

              <p className="text-gray-600 font-medium mt-2">Peoples</p>
              <p className="text-gray-800">2</p>
            </div>

            <div className="space-y-3">
              <p className="text-gray-600 font-medium">Chair ID</p>
              <p className="text-gray-800">25</p>

              <p className="text-gray-600 font-medium mt-2">Travel Date</p>
              <p className="text-gray-800">20/01/2025</p>

              <p className="text-gray-600 font-medium mt-2">License Plate</p>
              <p className="text-gray-800">003285AA</p>
            </div>
          </div>

          {/* QR Code */}
          <div className="px-6 py-6 flex justify-center border-b border-green-200">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/d/d0/QR_code_for_mobile_English_Wikipedia.svg"
              alt="QR Code"
              className="w-32 h-32"
            />
          </div>

          {/* Footer / Action */}
          <div className="px-6 py-4 text-center">
            <button className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-6 rounded-lg transition">
              Print Ticket
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
