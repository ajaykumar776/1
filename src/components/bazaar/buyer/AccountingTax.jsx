import React, { useState } from "react";
import personIcon from "assets/icons/PersonIcon.svg";
import companyIcon from "assets/icons/AboutCompanyIcon.svg";
import lightIcon from "assets/icons/LightIcon.svg";
import BookAppointment from "../seller/BookAppointment";
import emptyimg from "assets/images/bazaar/emptyImg.svg";

const AccountingTax = ({ data, user, coming_from = "", industry = "" }) => {
  const [bookAppointment, setBookAppointment] = useState(false);

  const { fname, lname, profile_url, company_details = [] } = user || {};

  const handleBookAppointment = () => {
    setBookAppointment(true);
  };
  const SectionHeader = ({ icon, title }) => (
    <div className="font-bold text-sm md:text-base border-b border-[#EBEBEB] px-6 py-3 flex items-center gap-x-2">
      <img
        src={icon}
        alt={`${title} Icon`}
        className="w-6 md:w-8 h-6 md:h-8 object-contain"
      />
      {title}
    </div>
  );

  const Card = ({ children }) => (
    <div className="bg-white rounded-2xl border shadow-md text-left pb-4">
      {children}
    </div>
  );

  const SellerDetail = ({ seller, industry }) => (
    <>
      <div className="flex items-center gap-x-3">
        <div className="w-16 h-16 bg-[#FFD763] overflow-hidden rounded-full shrink-0 flex justify-center items-center">
          {seller?.profile_url ? (
            <img
              src={seller?.profile_url || "https://placehold.co/64x64"}
              className="w-full h-full bg-white object-cover"
              alt="Seller"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "https://placehold.co/64x64";
              }}
            />
          ) : (
            <div className="text-[18px] font-semibold uppercase">
              {((seller?.fname?.[0] || '') + (seller?.lname?.[0] || '')) || ((fname?.[0] || '') + (lname?.[0] || ''))}
            </div>
          )}
        </div>
        <div>
          <h1 className="text-black text-base md:text-xl font-medium leading-tight line-clamp-1 ">

            { 
              ((seller?.fname || '') + " " + (seller?.lname || '')).trim() || 
              ((fname || '') + " " + (lname || '')).trim() 
            }
          </h1>
          <p className="text-[#8F8F8F] text-sm md:text-base mt-2 line-clamp-2">
            {seller?.location ||
              seller?.company_info?.location ||
              company_details?.[0]?.location}
          </p>
        </div>
      </div>

      <div>
        {seller?.company_info?.industry && (
          <p className="text-[#135AFF] inline-block text-sm   py-1 px-2 bg-[#F3F5FF] rounded-full">
            <span className="!line-clamp-1">
              {" "}
              {seller?.company_info?.industry}
            </span>
          </p>
        )}

        {coming_from === "form-data" && industry && (
          <p className="text-[#135AFF] inline-block text-sm   py-1 px-2 bg-[#F3F5FF] rounded-full">
            <span className="!line-clamp-1">{industry}</span>
          </p>
        )}
      </div>
    </>
  );

  const BookAppointmentButton = ({ onClick }) => {
    let isDisabled = coming_from === "form-data";
    if (data?.isAppointmentExist) {
      isDisabled = true;
    }
    

    return (
      <div
        onClick={!isDisabled ? onClick : undefined}
        className={`py-3 rounded-lg text-white text-center text-lg font-semibold tracking-wide ${
          isDisabled
            ? "bg-[#14141420] cursor-not-allowed"
            : "bg-[#141414] cursor-pointer"
        }`}
      >
        Book Appointment
      </div>
    );
  };

  return (
    <>
      <div className="grid grid-cols-12 gap-x-4 ">
        {/* LEFT SIDE */}
        <div className="col-span-12 lg:col-span-7 p-1 space-y-3">
          <div className="border border-[#EBEBEB] h-[300px] rounded-xl bg-gray-50 overflow-hidden">
            <ImagePreviewSlider images={data?.images} />
          </div>

          <Card>
            <h2 className="p-5 font-bold border-b">Description</h2>
            <div className="p-6 space-y-4">
              <div className="text-base">
                {data?.description || "No description"}
              </div>

              <div className=" space-y-2 border-t  border-[#EBEBEB] py-4 ">
                <div>
                  <h2 className="text-[#666666] text-sm pb-1 ">
                    What is the product
                  </h2>
                  <p className="font-medium">{data?.title}</p>
                </div>
                {data?.service_stand_out && (
                  <div className="border-t border-b border-[#EBEBEB] py-4">
                    <h2 className="text-[#666666] text-sm pb-1 ">
                      How does your product stands out
                    </h2>

                    <ul className="list-disc pl-6">
                      {data?.service_stand_out
                        ?.filter(
                          (item) =>
                            typeof item === "string" && item.trim() !== ""
                        )
                        .map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                    </ul>
                  </div>
                )}
                {data?.additional_info && (
                  <div className="  pt-4">
                    <h2 className="text-[#666666] text-sm pb-1">
                      Additional information about your product
                    </h2>
                    <p>{data?.additional_info}</p>
                  </div>
                )}
              </div>

              <div className="grid md:grid-cols-2 gap-x-2 border-t border-[#EBEBEB] pt-4">
                <div className="hidden md:flex items-center gap-2">
                  <div className="w-10 h-10 bg-[#FFFBED] rounded-full flex items-center justify-center">
                    <img
                      src={lightIcon}
                      alt="Light Icon"
                      className="object-contain"
                    />
                  </div>
                  <div>
                    <h2 className="text-[#666] text-xs">
                      Still have questions?
                    </h2>
                    <p className="text-[12px] font-medium mt-1">
                      Book an appointment to discuss with the seller
                    </p>
                  </div>
                </div>
                <BookAppointmentButton onClick={handleBookAppointment} />
              </div>
            </div>
          </Card>
        </div>

        {/* RIGHT SIDE */}
        <div className="col-span-12 lg:col-span-5 p-1 space-y-4">
          <Card>
            <SectionHeader icon={personIcon} title="Seller Details" />
            <div className="p-6 space-y-4">
              <SellerDetail
                seller={data?.createdBy}
                industry={data?.industry}
              />
              <BookAppointmentButton onClick={handleBookAppointment} />
            </div>
          </Card>

          <Card>
            <SectionHeader icon={companyIcon} title="About the company" />
            <div className=" p-3 text-[#666666] text-sm   max-h-[350px] overflow-y-scroll  leading-[140%] w-full ">
              {data?.createdBy?.company_info?.about ||
                company_details[0]?.about ||
                "No company info available."}
            </div>
          </Card>
        </div>
      </div>

      {bookAppointment && (
        <BookAppointment
          {...{ bookAppointment, setBookAppointment }}
          recipientId={data?.createdBy?._id}
          recipientName={data?.createdBy?.fname + " " + data?.createdBy?.lname}
          serviceId={data?._id}
          serviceDetails={data}
          Modaltype="Book Appointment"
          onClose={() => setBookAppointment(false)}
          isOpen={bookAppointment}
          coming_from="bazaar"
          type={"buyer"}
        />
      )}
    </>
  );
};

export default AccountingTax;

export const ImagePreviewSlider = ({ images = [] }) => {
  // ✅ Filter out invalid images (null, undefined, "", non-string)
  const validImages = images.filter(
    (img) => typeof img === "string" && img.trim() !== ""
  );

  const [current, setCurrent] = useState(0);
  const total = validImages.length;

  const goToPrev = () => {
    setCurrent((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrent((prev) => (prev === total - 1 ? 0 : prev + 1));
  };

  if (total === 0) {
    return (
      <div
        style={{
          backgroundImage: `url(${emptyimg})`,
          backgroundSize: "cover",
          backgroundPosition: "cover",
        }}
        className="border border-[#EBEBEB] h-[300px] bg-[#EBEBEB] rounded-xl  overflow-hidden flex items-center justify-center"
      ></div>
    );
  }

  return (
    <div className="relative border border-[#EBEBEB]  rounded-xl  overflow-hidden group">
      {/* Image Slide */}
      <div className="w-full h-full transition-all duration-500 ease-in-out">
        <img
          src={validImages[current]}
          alt={`Slide ${current}`}
          className="w-full h-[300px] object-cover"
          onError={(e) => {
            e.target.src = emptyimg;
          }}
          quality={100}
          loading="lazy"
        />
      </div>

      {/* Prev Arrow */}
      {total > 1 && (
        <button
          onClick={goToPrev}
          disabled={current === 0}
          className={`
            absolute left-2 top-1/2 transform -translate-y-1/2  
            bg-white shadow-md p-1 rounded-full hover:bg-gray-100
            ${
              current === 0 ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
            }
          `}
        >
          <svg
            className="w-4 h-4 text-black"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>
      )}

      {/* Next Arrow */}
      {total > 1 && (
        <button
          onClick={goToNext}
          disabled={current === total - 1}
          className={`
            absolute right-2 top-1/2 transform -translate-y-1/2  
            bg-white shadow-md p-1 rounded-full hover:bg-gray-100
            ${
              current === total - 1
                ? "opacity-50 cursor-not-allowed"
                : "cursor-pointer"
            }
          `}
        >
          <svg
            className="w-4 h-4 text-black"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      )}

      {/* Dots */}
      {total > 1 && (
        <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex gap-2">
          {validImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`w-3 h-3 rounded-full ${
                current === index ? "bg-white" : "bg-gray-400"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
};
