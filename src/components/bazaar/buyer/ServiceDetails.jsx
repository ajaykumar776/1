import React, { useEffect, useState, Suspense, lazy } from "react";
import { useParams } from "react-router-dom";
import detailsServicesbg from "assets/images/bazaar/detailsServicesbg.png";
import { getOrderByServiceId, getUserService } from "services/bazaarApi";
import tickmarkIcon from "assets/icons/tickmarkIcon.png";
import { formatRelativeTime } from "utils/helper";
import StepperStatus from "../common/StepperStatus";
const AccountingTax = lazy(() => import("./AccountingTax"));

const ServiceDetails = () => {
  const { id } = useParams();
  const [loading, setLoading] = useState(true);

  const [singleService, setSingleService] = useState(null);
  const [pendingOrder, setPendingOrder] = useState(null);
  const [repeatOrder, setRepeatOrder] = useState(null);
  const[isRepeatOrder, setIsRepeatOrder] = useState(false);
  const [isPendingOrder, setIsPendingOrder] = useState(false);

  const [pendingOrderLoading, setPendingOrderLoading] = useState(false);

  const fetchSingleService = async () => {
    try {
      const res = await getUserService(id);
      setSingleService(res?.response);
    } catch (err) {
      console.error("Error fetching service:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchLastOrderofService = async (service_id) => {
    try {
        setPendingOrderLoading(true);
        const res = await getOrderByServiceId(service_id);
        setPendingOrder(res?.response?.orders);
        setRepeatOrder(res?.response?.orders);
        setIsRepeatOrder(res.response?.orders?.orderStatus === "completed");
        setIsPendingOrder(res.response?.orders?.orderStatus === "in_progress");
        setPendingOrderLoading(false);
    } catch (err) {
      console.error("Error fetching service:", err);
    } finally {
        setPendingOrderLoading(false);
    }
  };

  useEffect(() => {
    if (id) 
        fetchSingleService();
        fetchLastOrderofService(id);
  }, [id]);

  console.log("res",pendingOrder, "repeat", repeatOrder);


  const SkeletonLoader = () => (
    <div className="bg-white p-6 rounded-2xl shadow-md border animate-pulse space-y-4">
      <div className="h-6 bg-gray-200 w-1/3 rounded" />
      <div className="h-4 bg-gray-200 w-1/2 rounded" />
      <div className="h-48 bg-gray-200 rounded" />
      <div className="h-4 bg-gray-200 w-3/4 rounded" />
      <div className="h-4 bg-gray-200 w-2/3 rounded" />
      <div className="h-10 bg-gray-200 w-32 rounded" />
    </div>
  );
  

  return (
    <div className="relative pb-10 overflow-hidden bg-white">
      {/* Background Image */}
      <div className="absolute top-0 left-0 h-[100px] md:h-[150px] w-full">
        <img
          src={detailsServicesbg}
          alt="Details Header"
          className="w-full h-full object-left-top"
        />
      </div>

      <div className="relative mt-2 md:mt-5 max-w-[1000px] px-4 md:px-10 mx-auto">
        <Suspense fallback={<SkeletonLoader />}>
        {isPendingOrder && <StepsOrder  data={pendingOrder}/>}
        {isRepeatOrder && <RepectOrder  data={repeatOrder}/>}
          {loading ? (
            <SkeletonLoader />
          ) : (
            <>
              <AccountingTax data={singleService} />
            </>
          )}
        </Suspense>
      </div>
    </div>
  );
};

export default ServiceDetails;


const RepectOrder = ({data}) => {
    return (
      <div className="bg-white rounded-2xl shadow-md overflow-hidden my-3 border">
        <div className="px-6 hidden md:flex justify-between items-center py-4 border-b">
          <div className="text-[#000] font-medium md:text-[20px] leading-[100%]">
            Repeat Order
          </div>
          <div className="hidden md:inline-flex bg-[#F5FFF6] justify-start items-center p-2 rounded-lg shadow-sm">
            <img
              src={tickmarkIcon}
              alt="tickmarkIcon"
              className="object-contain w-[14px] h-[14px]"
            />
            <span className="text-[#5EC064] text-[14px] font-bold leading-[100%] px-2 py-1">
              Deal closed on ({data?.createdAt ? formatRelativeTime(data?.createdAt) : "N/A"})
            </span>
          </div>
        </div>
        <div className="px-6 md:flex justify-between items-center py-3 text-left">
          <div className="text-[#000] font-medium text-[20px] leading-[100%]">
            <span className="text-[#3D3D3D] font-bold text-[16px] md:text-[20px]">
              Wish to repeat?
            </span>
            <div className="text-[#3D3D3D] font-light leading-[166%] text-[14px] md:text-base">
              Continue to book appointment
            </div>
          </div>
          <div
            // onClick={createAppointment}
            className="bg-[#141414] px-10 font-inter mt-2 md:mt-0 rounded-lg text-white flex py-3 justify-center items-center text-[12px] md:text-[18px] font-semibold tracking-[0.108px]"
          >
            Book Appointment
          </div>
        </div>
      </div>
    );
  };
  
  const StepsOrder = ({data}) => {
    const order = data;
    const steps=[
        { label: "Appointment", status: order?.statusHistory[0]?.status === "appointment" ? "completed" : "active" },
        { label: "In Progress", status: order?.statusHistory[1]?.status === "in_progress" ? "completed" : "active" },
        { label: "Deal Closed", status:  order?.statusHistory[2]?.status === "completed" ? "completed" : "active"  },
      ]
    return (
      <div className="bg-white rounded-2xl shadow-md my-3 overflow-hidden border">
        <div className="bg-[#FFF1DC] p-1 text-left block md:hidden">
          <span className="text-[#FF7A00] text-[14px] font-bold leading-[100%] px-4 py-1 uppercase">
            Deal In progress
          </span>
        </div>
        <div className="px-6 hidden md:flex justify-between items-center py-4 border-b">
          <div className="text-[#000] font-medium text-[20px] leading-[100%]">
            Deal status
          </div>
          <div className="inline-flex bg-[#FFF1DC] p-1 rounded-lg">
            <span className="text-[#FF7A00] text-[14px] font-bold leading-[100%] px-4 py-1">
              in progress
            </span>
          </div>
        </div>
        <div className="px-3 sm:px-6 flex justify-between items-center py-3 text-left">
          <div className="mx-auto py-2">
            <StepperStatus steps={steps} />
          </div>
        </div>
      </div>
    );
  };
