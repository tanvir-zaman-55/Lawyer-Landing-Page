import React from "react";
import female from "../src/assets/female.png";
const Testimonials = () => {
  return (
    <div>
      <div className="testimonial-container bg-[#F4FBFF] w-full h-auto lg:h-[610px] p-[64px]">
        <div className="testimonial-layout flex flex-col justify-center items-center">
          <div className="testimonial-header">
            <h2 className="font-[700] text-[30px] md:text-[40px] lg:text-[48px] leading-16 tracking-[0.5px] px-2 py-1  mx-auto text-center">
              Clients Testimonial
            </h2>
          </div>
          <div className="testimonial-comments w-full md: lg:w-[1110px] h-auto flex flex-col lg:flex-row text-center justify-between mx-auto mt-11 gap-[30px]">
            <div className="testimonial-1">
              <div className="client-comment relative bg-[#FFFFFF] rounded-xl px-[32px] py-[30px] md:py-[44px] lg:h-[220px] shadow-lg h-auto || after:content-[''] after:absolute after:bottom-[-16px] after:left-1/2 after:-translate-x-1/2 after:w-0 after:h-0 after:border-l-[12px] after:border-r-[12px] after:border-t-[16px] after:border-l-transparent after:border-r-transparent after:border-t-[#FFFF] after:[filter:drop-shadow(0_2px_4px_rgba(0,0,0,0.15))]">
                <h4 className="font-[500] text-[16px] lg:text-[18px] leading-7 mx-auto mb-[8px]">
                  Incredible Experience
                </h4>
                <p className="font-[400] text-[12px] lg:text-[14px] lg:w-[476px] leading-6 tracking-[0.5px]">
                  We had an incredible experience working with Landify and were
                  impressed they made such a big difference in only three weeks.
                  Our team is so grateful for the wonderful improvements they
                  made and their ability to get familiar with the concept so
                  quickly.
                </p>
              </div>
              <div className="client-profile flex justify-center items-center text-start mt-5 gap-4">
                <img
                  src={female}
                  alt=""
                  className="w-[56px] h-[56px] rounded-4xl"
                />
                <div className="client-name">
                  <h4 className="font-[700] text-[18px] text-[#151617] leading-7">
                    Anya Tailor Joy
                  </h4>
                  <p className="font-[400] text-[14px] text-[#4F4F4F]">
                    CEO,SF Industries
                  </p>
                </div>
              </div>
            </div>
            <div className="testimonial-2 ">
              <div className="client-comment relative bg-white rounded-xl px-[32px] py-[30px] md:py-[44px] lg:h-[220px] h-auto shadow-lg || after:content-[''] after:absolute after:bottom-[-16px] after:left-1/2 after:-translate-x-1/2 after:w-0 after:h-0 after:border-l-[12px] after:border-r-[12px] after:border-t-[16px] after:border-l-transparent after:border-r-transparent after:border-t-white after:[filter:drop-shadow(0_2px_4px_rgba(0,0,0,0.15))]">
                <h4 className="font-[500] text-[16px] lg:text-[18px] leading-7 mx-auto mb-[8px]">
                  Dependable, Responsive, Professional Partner
                </h4>
                <p className="font-[400] text-[12px] lg:text-[14px] lg:w-[476px] leading-6 tracking-[0.5px]">
                  Fermin Apps has collaborated with Landify team for several
                  projects such as Photo Sharing Apps and Custom Social
                  Networking Apps. The experience has been pleasant,
                  professional and exceeding our expectations.
                </p>
              </div>

              <div className="client-profile flex justify-center items-center text-start mt-5 gap-4">
                <img
                  src={female}
                  alt=""
                  className="w-[56px] h-[56px] rounded-4xl"
                />
                <div className="client-name">
                  <h4 className="font-[700] text-[18px] text-[#151617] leading-7">
                    Sri Alam
                  </h4>
                  <p className="font-[400] text-[14px] text-[#4F4F4F]">
                    CEO, Membagongkan GROUP
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
