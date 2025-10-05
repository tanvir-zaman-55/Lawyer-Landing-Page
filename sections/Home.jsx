import React from "react";
import airbnb from "../src/assets/airbnb.png";
import google from "../src/assets/google.png";
import hubspot from "../src/assets/hubspot.png";
import microsoft from "../src/assets/microsoft.png";
import hero from "../src/assets/hero.png";

const Home = () => {
  return (
    <div>
      <div className="home-container bg-[#F9F8F9] flex lg:flex-row flex-col items-center">
        <div className="home-layout lg:mt-[150px] lg:w-[891px] lg:ml-[55px] lg:mb-[46px] lg:mr-auto flex flex-col items-center lg:items-start">
          <div className="home-heading py-1 w-full leading-tight">
            <h1 className="text-[#094B72] lg:text-[90px] font-[700] text-4xl sm:text-5xl md:text-6xl text-center lg:text-start mt-10 lg:mt-0">
              Your Solution
              <br />
              Legal Consultancy
            </h1>
          </div>
          <div className="home-body mt-[40px] py-0.5">
            <p className="lg:font-[500] text-md text-[#4F4F4F] font-plusjakarta leading-loose text-center lg:text-start md:text-2xl">
              We are here to help you take care of your legality <br />
              with the best service especially for you.
            </p>
          </div>
          <button className="lg:text-[16px] text-sm font-[700] rounded-lg mt-[36px] text-[#F9F8F9] md:px-[36px] md:py-[29px] px-[18px] py-[18px] bg-[#094B72]">
            GET STARTED
          </button>

          <div className="flex">
            <img
              src={hero}
              alt=""
              className="lg:hidden w-[250px] h-auto md:w-[00px]"
            />
          </div>

          <div className="home-company mt-10 lg:mt-[115px] flex flex-col items-center lg:items-start max-w-[540px] min-h-[153px]">
            <p className="font-[400] lg:text-[22px] text-[#8B8C8C] text-md">
              Trusted by 10+ companies in indonesia
            </p>

            <div className="home-company-logos w-[200px] lg:w-[238px] h-auto mt-[34px] grid grid-cols-2 gap-5">
              <img src={airbnb} alt="" className="w-[90px] h-auto" />
              <img src={hubspot} alt="" className="w-[84px] h-auto" />

              <img src={microsoft} alt="" className="w-[122px] h-auto" />
              <img src={google} alt="" className="w-[84px] h-auto" />
            </div>
          </div>
        </div>
        <div className="relative">
          <img
            src={hero}
            alt=""
            className="hidden lg:block lg:left-[688px] lg:top-[100px] w-[549px] h-auto"
          />
        </div>
      </div>
    </div>
  );
};

export default Home;
