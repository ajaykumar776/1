import closeIcon from "assets/icons/close.png";
import likeimgs from "assets/icons/likesSymbol.svg";
import DownArrow from "assets/IconComponents/DownArrow";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import useModalScrollLock from "hooks/useModalScrollLock";


const likesBg = "https://qlone-api-uploads.s3.ap-south-1.amazonaws.com/web-static/assets/images/likesBg.png";


const LikesModal = ({ open, onClose, likes }) => {
  console.log(likes);
  const { auth } = useSelector((state) => state.app);
  const userId = auth?.user?._id;
  const navigate = useNavigate();

  useModalScrollLock(open);
  if (!open) return null;

  const handleProfileClick = (userId) => {
    navigate(`/connext-profile/${userId}`);
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-20  md:z-50 "
      onClick={onClose}
    >
      <div
        className=" w-full h-full md:h-auto md:max-w-[605px] bg-white relative md:rounded-[18px] overflow-hidden shadow-[8px_8px_20px_0px_rgba(28,28,28,0.05)] md:m-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="pt-20 md:hidden flex items-center gap-2 pb-4">
          <div onClick={onClose} className="md:hidden">
            <DownArrow className="rotate-90" />
          </div>
          <span className="text-[20px] font-semibold leading-[20px] ">
            Likes
          </span>
        </div>
        <img
          src={closeIcon}
          alt="close"
          onClick={onClose}
          className="w-5 h-5 hidden md:inline-block absolute right-4 top-4 cursor-pointer"
        />

        <div>
          <img src={likesBg} alt="likesBg" className="object-contain w-full" />
          <div className="bg-white w-[100px] h-[100px] shadow-xl relative z-10 flex justify-center items-center rounded-full mx-auto -mt-[65px] ">
            <img src={likeimgs} alt="likeimgs" className="object-contain" />
          </div>
        </div>
        <div className="flex justify-between items-center   px-5 -mt-2 border-[#EBEBEB]">
          <h1 className="text-[20px] font-semibold">Likes ({likes.length})</h1>
        </div>
        <div className=" p-2 md:p-5  max-h-[400px] overflow-y-scroll">
          <div>
            {likes.map((like, index) => (
              <div
                key={index}
                className="flex items-start md:items-center flex-col md:flex-row gap-5 border-b justify-between border-[#EBEBEB] py-2"
              >
                <div className="flex justify-start items-center gap-x-4 flex-1 ">
                  <div
                    onClick={() => handleProfileClick(like._id)}
                    className="w-8 h-8 rounded-full overflow-hidden flex justify-center shrink-0 items-center bg-[#FFD763] text-[#141414] text-[12px] font-semibold cursor-pointer"
                  >
                    {like?.profile_url ? (
                      <img
                        src={like.profile_url}
                        alt={`${like.fname} ${like.lname}`}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span>
                        {like?.fname?.[0] || ""}
                        {like?.lname?.[0] || ""}
                      </span>
                    )}
                  </div>

                  <div className="flex-1 w-full">
                    <div
                      onClick={() => handleProfileClick(like._id)}
                      className="text-[#141414] text-[16px] font-semibold leading-[20px] line-clamp-1 hover:underline cursor-pointer inline-block"
                    >
                      <span className="line-clamp-1">
                        {" "}
                        {like.fname} {like.lname}{" "} {userId === like._id && " ( You ) "}
                      </span>
                      
                    </div>
                    <div className=" text-[14px] w-full  text-[#666666] font-normal leading-[20px] flex  items-center gap-3">
                      <span className="">
                        {like?.industry?.length > 15
                          ? `${like?.industry?.slice(0, 12)}...`
                          : like?.industry?.slice(0, 15)}
                      </span>
                      <span className="flex justify-start items-center mx-2 gap-2">
                        <span className="w-1 h-1 bg-[#ededed] rounded-full">
                          {" "}
                        </span>
                        <span className=" text-right">
                          {like?.location?.length > 15
                            ? `${like?.location?.slice(0, 12)}...`
                            : like?.location?.slice(0, 15)}{" "}
                        </span>
                      </span>
                    </div>
                  </div>
                </div>

                <div
                  className="inline-block text-center text-black text-[14px] shrink-0 font-semibold leading-[100%] w-full md:w-auto border border-[#141414] py-2 px-3 rounded-full cursor-pointer hover:text-[#fff] hover:bg-[#141414] transition-all duration-300 ease-in-out"
                  onClick={() => handleProfileClick(like?._id)}
                >
                  View Profile
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LikesModal;
