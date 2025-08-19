
import React from "react";
import { useNavigate } from 'react-router-dom';
const ProfileCard = ({ name, profession, image ,user_id ,fname,lname}) => {

  const navigate = useNavigate();
  return (
    <div className="bg-white rounded-xl p-3 xl:p-5 space-y-5 flex flex-col border justify-between items-center">
      <div className="w-[80px] xl:w-[120px] h-[80px] xl:h-[120px] border rounded-full ">
        {/* Optionally, you can use an image */}
       {image ? (
          <img src={image} alt="profile" className="w-full h-full rounded-full object-cover"   onError={(e) => {
            e.target.src = "https://placehold.co/28x28";
          }} />
        ) : (
          <div className="w-full h-full bg-[#FFC938] rounded-full flex justify-center items-center text-4xl font-medium"> {fname?.charAt(0)?.toUpperCase()}{lname?.charAt(0)?.toUpperCase()}</div>
        )}
      </div>
      <div>
        <h1 className="text-[12px] xl:text-[14px] font-medium line-clamp-1">
          {name}

        </h1>
        <p className="text-[#8F8F8F] font-normal text-[12px] line-clamp-1">{profession}</p>
      </div>
      <div
        className="border border-[#000] w-full text-center rounded-lg py-2 text-[12px] md:text-[14px] font-semibold cursor-pointer"
        onClick={() => {
          navigate(`/connext-profile/${user_id}`);
        }}
      >
        View Profile
      </div>
    </div>
  );
};

export default ProfileCard;
