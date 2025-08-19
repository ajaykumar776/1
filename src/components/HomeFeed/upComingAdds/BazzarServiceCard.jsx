import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllServices } from "services/bazaarApi";
import emptyimg from "assets/images/bazaar/emptyImg.svg";
import ArrowIcon from "assets/IconComponents/ArrowIcon";
import { useSelector } from "react-redux";

// Skeleton component
const CardSkeleton = () => (
  <div className="min-w-[225px] max-w-[225px] h-[260px] bg-gray-200 rounded-[10px] animate-pulse" />
);

const BazzarServiceCard = () => {
  const [services, setServices] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  const {
    dependency: {
      homefeedServices
    },
  } = useSelector((state) => state.app)

useEffect(() => {
  if (homefeedServices?.length) {
    const shuffled = [...homefeedServices].sort(() => 0.5 - Math.random());
    const randomFour = shuffled.slice(0, 4);
    setServices(randomFour);
    setIsLoading(false);
  }
}, [homefeedServices]);


  // Don't render if page is out of bounds or no services
  if (services.length === 0) return null;

  return (
    <div className="bg-white rounded-[27px] overflow-hidden border border-gray-300 relative">
      <div className="py-4 px-5 text-left">
        <span className="text-[18px] md:text-[20px] font-semibold">
          Services you might be interested in?
        </span>
      </div>

      <div className="py-4 px-2">
        <div className="w-full h-full overflow-x-auto whitespace-nowrap scroll-smooth scrollbar-hide px-2">
          <div className="inline-flex gap-4">
            {isLoading
              ? [...Array(3)].map((_, i) => <CardSkeleton key={i} />)
              : services?.map((card, index) => {
                  const validBanner = card.images?.find((img) => img);
                  const isSingleCard = services.length === 1;

                  return (
                    <div
                      key={index}
                      className={`border border-[#E0E0E0] min-w-[225px] max-w-[225px] rounded-[10px] overflow-hidden bg-white cursor-pointer ${
                        isSingleCard ? "mx-auto" : ""
                      }`}
                      onClick={() =>
                        navigate(`/bazaar/service-details/${card._id}`, {
                          state: { title: card?.title },
                        })
                      }
                    >
                      <div className="bg-[#E0E0E0] h-[150px] w-full">
                        <img
                          src={validBanner || emptyimg}
                          alt="card images"
                          onError={(e) => {
                            e.target.src = emptyimg;
                          }}
                          className="h-full w-full object-cover"
                        />
                      </div>

                      <div className="p-4 text-left space-y-2 min-h-[100px]">
                        <h2 className="text-sm text-[#000000E5] font-medium line-clamp-2">
                          {card?.title}
                        </h2>
                        <p className="text-xs text-[#00000099] line-clamp-2">
                          {card?.location}
                        </p>
                      </div>
                    </div>
                  );
                })}
          </div>
        </div>
      </div>

      {!isLoading && services.length > 0 && (
        <div
          onClick={() => navigate("/bazaar/buyer-Service")}
          style={{
            background:
              "linear-gradient(236.63deg, #272ED1 12.91%, #276BD1 56.75%, #5C88F8 92.99%)",
          }}
          className="text-white text-sm font-semibold hover:underline py-3 border-t text-center cursor-pointer flex justify-center items-center gap-x-2 w-full"
        >
          View More <ArrowIcon width="20" height="12" color="#fff" />
        </div>
      )}
    </div>
  );
};

export default BazzarServiceCard;
