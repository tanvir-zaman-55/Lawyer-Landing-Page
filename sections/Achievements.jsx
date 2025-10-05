import React from "react";

const Achievements = () => {
  return (
    <div className="bg-[#1282A6] mx-auto text-[#FFFFFF]">
      <div className="achv-container w-full h-[376px] flex justify-center items-center">
        <div className="achv-layout flex flex-col">
          <div className="achv-heading text-center">
            <h2 className="lg:text-[48px] text-[30px] md:text-[40px] font-[900] mx-auto py-2">
              Some count that matters
            </h2>
            <p className="font-[400] text-[14px] md:text-[16px] lg:text-[18px] mx-auto py-2">
              Our achievement in the journey depicted in numbers
            </p>
          </div>
          <div className="achv-numbers grid grid-cols-3 text-center mt-[48px] md:w-[825px] h-auto w-[500px]">
            <div>
              <h3 className="font-[800] text-[30px] md:text-[40px] lg:text-[48px] p-2">
                30
              </h3>
              <p className="font-[400] text-[14px] md:text-[16px] lg:text-[18px]">
                clients
              </p>
            </div>
            <div className="px-border-solid border-x-[1px]">
              <h2 className="font-[800] text-[30px] md:text-[40px] lg:text-[48px] p-2 mx-2">
                300+
              </h2>
              <p className="font-[400] text-[14px] md:text-[16px] lg:text-[18px]">
                Taken business legalities
              </p>
            </div>
            <div>
              <h2 className="font-[800] text-[30px] md:text-[40px] lg:text-[48px] p-2 mx-2">
                8
              </h2>
              <p className="font-[400] text-[14px] md:text-[16px] lg:text-[18px]">
                Years of Journey
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Achievements;
