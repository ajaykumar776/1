import moment from "moment";
import clockIcon from "assets/icons/clockIcon.svg";
import emptyimg from "assets/images/bazaar/emptyImg.svg";


export const UpcomingAppointment = ({ upcomingApt }) => {
 

  console.log(upcomingApt, "upcomingApt");
  
 

  const formattedDate = moment(upcomingApt.appointment_date_time).format(
    "DD MMM"
  );

  const isJoinButtonEnabled = () => {
    const appointmentTime = moment(upcomingApt.appointment_date_time);
    return moment().isAfter(appointmentTime.subtract(15, "minutes"));
  };


  const banner_image = upcomingApt?.Service_information?.[0]?.images;

  const validBanner = banner_image?.find((img) => img);

  return (
    <div className="bg-[#FFF7EB] p-5 mb-6 flex flex-col md:flex-row justify-between items-center gap-4">
      <div className="flex flex-col md:flex-row gap-4 items-start w-full">
        <div className="bg-[#FFFFFFBF]  rounded-xl w-[80px] h-[40px] sm:h-[80px] hidden md:flex justify-center items-center sm:flex-col font-bold text-xl md:text-2xl">
          <span className="block text-black">
            {moment(upcomingApt.appointment_date_time).format("DD")}
          </span>
          <span className="hidden sm:block text-sm md:text-[18px] text-[#141414]">
            {moment(upcomingApt.appointment_date_time).format("MMM")}
          </span>
        </div>
        <div>
          <div className=" flex">
            <span className="bg-orange-100 text-orange-500 text-xs px-3 py-1 inline-block  rounded-full ">
              Upcoming Appointment
            </span>
          </div>

          <div className="flex gap-4 items-start justify-start mt-2">
            <div className="w-[84px] h-[50px] border rounded-lg overflow-hidden">
              {validBanner ? (
                <img
                  src={validBanner}
                  alt="Loading..."
                  className="object-cover h-full w-full"
                  onError={(e) => {
                    e.target.src = emptyimg;
                  }}
                />
              ) : (
                <img
                  src={emptyimg}
                  alt="emptyimg"
                  className="object-cover h-full w-full"
                />
              )}
            </div>
            <div className="space-y-1">
              <h2 className="text-base font-semibold text-left">
                {upcomingApt.Service_information?.[0]?.title}
              </h2>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                {upcomingApt?.user?.profile_url ? (
                  <img
                    src={upcomingApt?.user?.profile_url}
                    alt=""
                    className="w-6 h-6 rounded-full"
                  />
                ) : (
                  <div className="w-6 h-6 rounded-full bg-gray-300 flex items-center justify-center">
                    <span>
                      {upcomingApt?.user?.full_name?.charAt(0)?.toUpperCase() ||
                        "U"}
                    </span>
                  </div>
                )}
                {upcomingApt?.user?.full_name}
                <div className="flex items-center gap-2 border-l pl-3">
                  <img src={clockIcon} className="w-4 h-4" alt="time" />
                  {moment(upcomingApt.appointment_date_time).format("h:mm A")}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <button
        className={`bg-black text-white min-w-[120px] w-full md:w-[150px] px-5 py-2 rounded-lg ${
          isJoinButtonEnabled() ? "" : "opacity-50 cursor-not-allowed"
        }`}
        onClick={() =>
          isJoinButtonEnabled() &&
          window.open(upcomingApt?.user?.meeting_link, "_blank")
        }
      >
        Join
      </button>
    </div>
  );
};
