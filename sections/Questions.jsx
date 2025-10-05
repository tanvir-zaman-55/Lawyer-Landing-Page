import React from "react";
import male from "../src/assets/male.jpg";
import { Phone } from "lucide-react";
const Questions = () => {
  return (
    <div>
      <div className="questions-container bg-white w-full h-auto lg:h-374px">
        <div className="questions-layout flex flex-col lg:flex-row lg:justify-between ">
          <div className="questions-info flex flex-col items-start justify-center p-10 gap-4 lg:gap-8">
            <h2 className="font-[700] text-[30px] lg:text-[48px] leading-16 tracking-[0.5px] w-full">
              Complex Questions?
            </h2>
            <p className="font-[400] text-[18px] lg:text-[24px] leading-9 tracking-[0.5px] w-full lg:w-[821px] text-[#4F4F4F]">
              Request for a personalized budget for your legal problem. We will{" "}
              <br />
              send you a coupe options in 24 hours. You can have free consult if
              a our first customer
            </p>
            <button className="bg-[#0F6E8C] flex px-4 lg:px-9 py-3.5  gap-2 lg:gap-4 text-[#F9F8F9] font-[600] text-[18px] lg:text-[22px] rounded-lg">
              {" "}
              <Phone className="text-white" /> Call now
            </button>
          </div>
          <div className="quesions-img lg:w-[700px] lg:h-[374px] overflow-hidden relative">
            <img
              src={male}
              alt="lawyer"
              className="w-full h-full object-cover object-top-left scale-120 rounded-bl-4xl "
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Questions;
