import React, { useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Custom Prev Arrow
const PrevArrow = ({ onClick }) => (
  <button
    onClick={onClick}
    className="absolute left-2 top-1/2 transform -translate-y-1/2 z-10 bg-white p-1 rounded-full shadow hover:bg-gray-100"
  >
    <svg
      className="w-4 h-4 text-black"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
    </svg>
  </button>
);

// Custom Next Arrow
const NextArrow = ({ onClick }) => (
  <button
    onClick={onClick}
    className="absolute right-2 top-1/2 transform -translate-y-1/2 z-10 bg-white p-1 rounded-full shadow hover:bg-gray-100"
  >
    <svg
      className="w-4 h-4 text-black"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
    </svg>
  </button>
);

const PostSlider = ({ images }) => {
  const [current, setCurrent] = useState(0);
  const sliderRef = React.useRef(null);

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    autoplay: true,
    autoplaySpeed: 3000,
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
    beforeChange: (oldIndex, newIndex) => {
      setCurrent(newIndex);
    },
  };

  const handleDotClick = (index) => {
    setCurrent(index);
    sliderRef.current?.slickGoTo(index);
  };

  return (
    <div className="relative">
      {images && images.length === 1 ? (
        <img
          src={images[0]}
          alt="postData"
          className="w-full h-[300px] md:h-[400px] object-contain py-4"
        />
      ) : (
        images && images.length > 1 && (
          <>
            <Slider {...settings} ref={sliderRef}>
              {images.map((imgSrc, index) => (
                <div
                  key={index}
                  className="w-full h-[300px] md:h-[400px] py-4 outline-none relative"
                >
                  <img
                    src={imgSrc}
                    alt={`Slide ${index + 1}`}
                    className="w-full h-full object-contain outline-none cursor-pointer"
                  />
                </div>
              ))}
            </Slider>

            {/* Custom Dots */}
            <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex gap-2 z-10">
              {images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => handleDotClick(index)}
                  className={`w-2 h-2 rounded-full ${
                    current === index ? "bg-red-500" : "bg-gray-400"
                  }`}
                />
              ))}
            </div>
          </>
        )
      )}
    </div>
  );
};

export default PostSlider;
