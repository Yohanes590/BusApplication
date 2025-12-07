"use client";
export default function Welcome() {
  return (
    <>
      <div className="image-container mt-[40px] flex justify-center items-center">
        <img src="/welcome.png" alt="welcome" />
      </div>
      <div className="text-content text-center w-[100%] flex justify-center">
        <div className="text-container w-[90%]">
          <h1 className="text-[30px] font-bold">Travel With Safety </h1>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco
          </p>
          <div className="lower-imag flex justify-center mt-[20px] mb-[20px]">
            <img src="/prog.png" alt="welcome" />
          </div>

          <button
            onClick={() => (window.location.href = "/home")}
            className="w-[90%] h-[50px] bg-green-700 rounded-[10px] text-white"
          >
            Get started
          </button>
        </div>
      </div>
    </>
  );
}
