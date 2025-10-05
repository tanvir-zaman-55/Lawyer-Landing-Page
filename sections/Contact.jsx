import React from "react";
import logo from "../src/assets/Logo.png";
import { Instagram } from "lucide-react";
import { Volleyball } from "lucide-react";
import { Twitter } from "lucide-react";
import { Youtube } from "lucide-react";

const Contact = () => {
  return (
    <div>
      <div className="Contact-container w-full h-auto lg:h-[502px] bg-[#0F6E8C] text-white">
        <div className="Contact-layout h-full mx-auto py-[40px] px-[50px] lg:py-[99px] lg:px-[165px] flex flex-col lg:flex-row justify-center lg:justify-between items-center">
          <div className="contact-profile flex justify-center items-center gap-2 ">
            <img src={logo} alt="" className="size-6 md:size-8" />
            <p className="font-[700] text-[18px] md:text-[22px]">Lawliet</p>
          </div>
          <div className="contact-details grid grid-cols-3 w-full h-auto lg:w-[540px] lg:h-[232px] mt-8 text-center">
            <div className="product">
              <h4 className="font-[500] text-[16px] md:text-[20px] leading-8">
                Product
              </h4>
              <div className="text-[400] text-[12px] md:text-[16px] leading-7 flex flex-col mt-4 md:mt-8 gap-2 md:gap-3">
                <p>Overview</p>
                <p>Features</p>
                <p>Tutorials</p>
                <p>Pricing</p>
                <p>Releases</p>
              </div>
            </div>

            <div className="company">
              <h4 className="font-[500] text-[16px] md:text-[20px] leading-8">
                Company
              </h4>
              <div className="text-[400] text-[12px] md:text-[16px] leading-7 flex flex-col mt-4 md:mt-8 gap-3">
                <p>About</p>
                <p>Press</p>
                <p>Careers</p>
                <p>Contact</p>
                <p>Partners</p>
              </div>
            </div>
            <div className="Support">
              <h4 className="font-[500] text-[16px] md:text-[20px] leading-8">
                Support
              </h4>
              <div className="text-[400] text-[12px] md:text-[16px] leading-7 flex flex-col mt-4 md:mt-8 gap-3">
                <p>Help Center</p>
                <p>Terms of Service</p>
                <p>Legal</p>
                <p>Privacy Policy</p>
                <p>Status</p>
              </div>
            </div>
          </div>
        </div>
        <div className="footer bg-[#05546D] w-full h-[70px] flex justify-between items-center px-[30px] md:px-[100px] lg:px-[165px]">
          <p className="font-[400] text-[14px] leading-6">
            © 2021 Lawliet. All rights reserved
          </p>
          <div className="icons grid grid-cols-4 gap-4">
            <Instagram />
            <Volleyball />
            <Twitter />
            <Youtube />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
