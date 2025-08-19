import ArrowRight from "assets/IconComponents/ArrowRight";
import React, { useRef } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import quotes from "../../assets/icons/quost.svg";
import testimonialImg from "../../assets/icons/event/testimonialImg.svg";

const quotesData = [
  {
    id: 1,
    quote:
      "Rajiv's program was Greeaaat!!! Got an amazing template and guidance on what and how to set systems and scaleup to being a very profitable business. After this session I decided to continue my journey of learning.",
    name: "Gurunatham",
    location: "Hyderabad",
  },
  {
    id: 2,
    quote: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    name: "John Doe",
    location: "New York",
  },
  {
    id: 3,
    quote: "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    name: "Jane Smith",
    location: "Los Angeles",
  },
  {
    id: 4,
    quote: "Ut enim ad minim veniam, quis nostrud exercitation ullamco.",
    name: "Alex Johnson",
    location: "Chicago",
  },
  {
    id: 5,
    quote: "Duis aute irure dolor in reprehenderit in voluptate velit esse.",
    name: "Emily Davis",
    location: "San Francisco",
  },
  {
    id: 6,
    quote: "Excepteur sint occaecat cupidatat non proident.",
    name: "Michael Brown",
    location: "Seattle",
  },
  {
    id: 7,
    quote: "Sunt in culpa qui officia deserunt mollit anim id est laborum.",
    name: "Sarah Wilson",
    location: "Austin",
  },
  {
    id: 8,
    quote: "Phasellus faucibus scelerisque eleifend donec pretium.",
    name: "David Lee",
    location: "Boston",
  },
  {
    id: 9,
    quote: "Curabitur non nulla sit amet nisl tempus convallis quis ac lectus.",
    name: "Olivia Martinez",
    location: "Miami",
  },
  {
    id: 10,
    quote: "Nulla porttitor accumsan tincidunt.",
    name: "William Garcia",
    location: "Dallas",
  },
];
const Testimonials = ({ data = quotesData }) => {
  const sliderRef = useRef(null);

  const settings = {
    arrows: false,
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <div
      className="rounded-[20px] md:rounded-[30px] overflow-hidden p-4 md:p-8 mt-4 text-white mx-2 md:mx-5 bg-no-repeat bg-center bg-cover mb-4 md:mb-14"
      style={{ backgroundImage: `url(${testimonialImg})` }}
    >
      <div className="flex justify-between items-center mx-5 md:mx-10">
        <div className="text-left">
          <h2 className=" text-[20px] md:text-[30px] leading-[150%] textPlace font-normal">
            Testimonials
          </h2>
          <h1 className="text-base md:text-[20px] md:leading-[34px]">
            Here are some testimonials from our users after they attended the
            program
          </h1>
          {/* <span className="inline-block md:block">Attended the Program</span> */}
        </div>
        <div className="hidden md:flex items-start gap-x-5">
          <div
            onClick={() => sliderRef.current?.slickPrev()}
            className="bg-[rgba(255,255,255,0.05)] p-3 rounded rotate-180 cursor-pointer"
          >
            <ArrowRight color="#fff" />
          </div>
          <div
            onClick={() => sliderRef.current?.slickNext()}
            className="bg-[rgba(255,255,255,0.05)] p-3 rounded cursor-pointer"
          >
            <ArrowRight color="#fff" />
          </div>
        </div>
      </div>
      <div className="w-full overflow-hidden mt-3">
        <Slider
          ref={sliderRef}
          {...settings}
          className="max-w-[1000px] mx-auto w-full"
        >
          {data?.map((item) => (
            <TestimonialsCard
              key={item.id}
              quote={item.quote}
              name={item.name}
              location={item.location}
            />
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default Testimonials;

const TestimonialsCard = ({ quote, name, location }) => {
  return (
    <div className="bg-[rgba(255,255,255,0.03)] p-4 md:p-6 shadow text-left space-y-5 mx-5 h-[350px] flex flex-col justify-between">
      <img
        src={quotes}
        alt="quotes"
        className="object-contain w-[20px] md:w-[30px] h-[20px] md:h-[30px]"
      />
      <p className="flex-1 text-sm md:text-[15px]  leading-[125%]  ">
        {quote}
      </p>
      <div>
        <h2 className="textPlace">{name}</h2>
        <h2 className="font-semibold">{location}</h2>
      </div>
    </div>
  );
};
