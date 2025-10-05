import React from "react";
import circle from "../src/assets/circle.png";
import bag from "../src/assets/bag.png";
import rocket from "../src/assets/rocket.png";
import arrow from "../src/assets/arrow.png";
const Services = () => {
  return (
    <div>
      <div className="services-container bg-[#F2FCFF] w-full h-auto py-[126px]">
        <div className="services-layout flex flex-col items-center justify-center lg:flex-row lg:justify-center lg:items-center">
          <div className="sevices-heading w-[420px] mx-[50px]">
            <h2 className="font-[700] text-[30px] md:text-[40px] lg:text-[48px] text-[#2D2F30] text-center lg:text-start">
              Why do we help with legalization?
            </h2>
            <p className="font-[400] text-[15px] lg:text-[20px] text-[#8B8C8C] w-[384px] h-auto leading-[36px] tracking-[0.5px] mt-7 ">
              We are here for UMKM in Indonesia to carry out the legalization
              process, which is sometimes complicated.
            </p>
          </div>
          <div className="services-card w-auto lg:w-[545px] grid grid-cols-1 sm:grid-cols-2 gap-5 mt-8 lg:mt-none">
            <div className="card-1 w-[290px] h-[280px] sm:w-[255px] sm:h-[255px] p-6 bg-[#FCFCFC] flex flex-col items-start justify-start  shadow-gray-200 shadow-lg rounded-lg">
              <img src={circle} alt="" />

              <div className="card-text mt-[18px]">
                <h4 className="font-[700] text-[22px] text-[#363940] leading-[22px] tracing-[0.5px]">
                  Environmental <br />
                  Law
                </h4>
                <p className="font-[400] text-[14px] text-[#8B8C8C] leading-[24px] tracking-[0.3px] mt-[10px]">
                  Environmental legal issues might occur since the planned
                  business activities are designed
                </p>
              </div>
            </div>
            <div className="card-2 w-[290px] h-[280px] sm:w-[255px] sm:h-[255px] p-6 bg-[#FCFCFC] flex flex-col items-start justify-start  shadow-gray-200 shadow-lg rounded-lg">
              <img src={bag} alt="" />
              <div className="card-text mt-[18px]">
                <h4 className="font-[700] text-[22px] text-[#363940] leading-[22px] tracing-[0.5px]">
                  Corporate and Commercial
                </h4>
                <p className="font-[400] text-[14px] text-[#8B8C8C] leading-[24px] tracking-[0.3px] mt-[10px]">
                  We provide a complete range of services for the continuity of
                  your business activities
                </p>
              </div>
            </div>
            <div className="card-3 w-[290px] h-[280px] sm:w-[255px] sm:h-[255px] p-6 bg-[#FCFCFC] flex flex-col items-start justify-start  shadow-gray-200 shadow-lg rounded-lg">
              <img src={rocket} alt="" />
              <div className="card-text mt-[18px]">
                <h4 className="font-[700] text-[22px] text-[#363940] leading-[22px] tracing-[0.5px]">
                  Information and Technology
                </h4>
                <p className="font-[400] text-[14px] text-[#8B8C8C] leading-[24px] tracking-[0.3px] mt-[10px]">
                  IT not followed by the existing regulation which might cause
                  legal uncertainty and business uncertainty.
                </p>
              </div>
            </div>
            <div className="card-4 w-[290px] h-[280px] sm:w-[255px] sm:h-[255px] p-6 bg-[#FCFCFC] flex flex-col items-start justify-start  shadow-gray-200 shadow-lg rounded-lg">
              <img src={arrow} alt="" />
              <div className="card-text mt-[18px]">
                <h4 className="font-[700] text-[22px] text-[#363940] leading-[22px] tracing-[0.5px]">
                  Other Services
                </h4>
                <p className="font-[400] text-[14px] text-[#8B8C8C] leading-[24px] tracking-[0.3px] mt-[10px]">
                  In dealing with disruptive economic and legal challenge, our
                  firm also provide various legal services.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
