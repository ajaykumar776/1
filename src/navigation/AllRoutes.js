import React, { useEffect, lazy, useState } from "react";
import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import useApiResponseHandler from "hooks/useApiResponseHandler";
import { setApiResponseHandler } from "services/apiConfig";
import Logout from "components/Logout";
import EmployeesDocuments from "components/layout/EmployeesDocuments";
import Service from "components/bazaar/buyer/Service";
import Seller from "components/bazaar/buyer/Seller";
import Appointment from "components/bazaar/common/Appointment";
import Orders from "components/bazaar/common/Order";
import BazaarSellerLayout from "components/layout/BazaarSellerLayout";
import SellerHome from "components/bazaar/seller/Home/SellerHome";
import BuyerHome from "components/bazaar/buyer/Home/BuyerHome";
import AddNewServices from "components/bazaar/seller/AddNewServices";
import ServiceDetails from "components/bazaar/buyer/ServiceDetails";
import MyServices from "components/bazaar/seller/MyService";

import { useSelector } from "react-redux";
import ZoomSdkPage from "pages/ZoomSdk";
import VideoPlayer from "components/video-test/VideoPlayer";
import PageNotFound from "components/shared/PageNotFound";
import OLIEventDashboard from "pages/OLIEventDashboard";
import AutoLogin from "components/shared/AutoLogin";
import GuestTicket from "components/eventRegistrations/GuestTicket";
import TTPProgram from "pages/TTPProgram";
import MMAEventDashboard from "pages/MMAEventDashboard";
import PMPProgram from "pages/PMPProgram";
import { StreakPopup } from "components/shared/StreakPopup";
import { useModal } from "hooks/Modal";
import { socket } from "utils/sockets/socket";

const BazaarBuyerLayout = lazy(() => import("components/layout/BazaarBuyerLayout"));

// Lazy-loaded pages
const HomeComponent = lazy(() => import("../pages/home"));
const HomePage = lazy(() => import("../pages/homePage"));
const Profile = lazy(() => import("../pages/profile"));
const Connext = lazy(() => import("../pages/connext"));
const ConnextProfile = lazy(() => import("../pages/connextProfile"));
const Growth = lazy(() => import("../pages/growth"));
const Overview = lazy(() => import("../pages/Overview"));
const StartedProgram = lazy(() => import("../pages/startedProgram"));
const ResourcePdf = lazy(() => import("../pages/ResourcePdf"));
const AllResource = lazy(() => import("../pages/AllResource"));
// const SellerServicesPage = lazy(() => import("../pages/SellerServicesPage"));
// const AddServicesSellerPage = lazy(() => import("../pages/AddServicesSellerPage"));

const ChatPage = lazy(() => import("../pages/chatPage"));
const NotificationPage = lazy(() => import("../pages/NotificationPage"));
const ViewPdfPAge = lazy(() => import("../pages/ViewPdfPAge"));
const EventDashboard = lazy(() => import("../pages/EventDashboard"));
const GapProgram = lazy(() => import("../pages/gapProgram"));
const MBAProgram = lazy(() => import("../pages/MBAProgram"));
const GapKyc = lazy(() => import("components/gap_kyc/GapKyc"));
const MBAKyc = lazy(() => import("components/mba_kyc/MBA_Kyc"));
const AppHelpCenter = lazy(() => import("help/AppHelpCenter"));
const FAQsContent = lazy(() => import("help/FAQsContent"));
const TextIframe = lazy(() => import("../pages/textIframe"));
const MMPDashboard = lazy(() => import("../pages/MMPDashboard"));
const BMADashboard = lazy(() => import("../pages/BMADashboard"));
const EventDetail = lazy(() => import("../components/eventRegistrations/EventDetail"));


const AllRoutes = () => {
  const { openModal,closeModal } = useModal();
  const [userType, setUserType] = useState("");
  const {auth: { user: c_user }} = useSelector((state) => state.app);

  useEffect(()=>{
    setUserType(c_user?.program_type?.type)
  },[])

  const apiResponseHandler = useApiResponseHandler();

  useEffect(() => {
    setApiResponseHandler(apiResponseHandler);
  }, [apiResponseHandler]);

  useEffect(() => {
    socket.on("achivedMilestones", (data) => {
      handleOpenModal(data);
    });

    socket.on("inactiveUser", (data) => {
      console.log("No Activity Popup after login over 4hrs",data);
      alert(`No Activity Popup after login over 4hrsd`);
    });
  }, []);

  const handleOpenModal = (data ) => {
    const {milestone, userId,connections } = data?.data;
    console.log("achivedMilestones", data);
    openModal("", <StreakPopup closeModal={closeModal} count={milestone} />, {
      size: "w-[431px]",
      mode: "modal",
      header: false,
      handleClickOutside: false,
    });
  };


  return (
      <Routes>

        <Route path="/logout" element={<Logout />} />
        <Route path="/" element={<HomeComponent />} />
        <Route path="/customers-documents" element={<EmployeesDocuments />} />


        <Route path="/home" element={<ProtectedRoute><HomePage /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="/connext" element={<ProtectedRoute><Connext /></ProtectedRoute>} />
        <Route path="/proficorn" element={<ProtectedRoute><Connext proficorn={true} /></ProtectedRoute>} />
        <Route path="/connext-profile/:userId" element={<ProtectedRoute><ConnextProfile /></ProtectedRoute>} />

        {/* growth page  */}
        <Route path="/growth" element={<ProtectedRoute><Growth /></ProtectedRoute>} />
        <Route path="/growth/program-Overview" element={<ProtectedRoute><Overview /></ProtectedRoute>} />
        <Route path="/growth/started-program" element={<ProtectedRoute><StartedProgram /></ProtectedRoute>} />
        <Route path="/growth/resourceview" element={<ProtectedRoute><ResourcePdf /></ProtectedRoute>} />
        <Route path="/growth/allresource" element={<ProtectedRoute><AllResource /></ProtectedRoute>} />
        <Route path="/growth/viewpdf" element={<ProtectedRoute><ViewPdfPAge /></ProtectedRoute>} />

        {/* buyer... */}
        <Route
          path="/bazaar"
          element={
            <ProtectedRoute>
              <BazaarBuyerLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<BuyerHome />} />
          <Route path="buyer-Service" element={<Service />} />
          <Route path="buyer-seller" element={<Seller />} />
          <Route path="buyer-appointment" element={<Appointment type='buyer' />} />
          <Route path="buyer-orders" element={<Orders type="buyer" />} />
          <Route path="service-details/:id" element={<ServiceDetails />} />
        </Route>
        {/* // seller  */}
            <Route
              path="/seller"
              element={
                <ProtectedRoute>
                  {/* <RoleBasedRoute allowRoles={["MBA"]}> */}
                  <BazaarSellerLayout />
                  {/* </RoleBasedRoute> */}
                </ProtectedRoute>
              }
            >
              <Route index element={<SellerHome />} />
              <Route path="service" element={<MyServices />} />
              <Route path="addservice" element={<AddNewServices />} />
              <Route path="appointment" element={<Appointment type="seller" />} />
              <Route path="orders" element={<Orders type="seller" />} />
            </Route>

        {/* chats  */}
        <Route path="/chat" element={<ProtectedRoute><ChatPage /></ProtectedRoute>} />
        <Route path="/notification" element={<ProtectedRoute><NotificationPage /></ProtectedRoute>} />

        {/* MBA */}
        <Route path="/mymba/home" element={<ProtectedRoute><TextIframe url="https://www.qloneapp.com/version-test/rajesh_test?menu=Ops%20Home&panel=Operation&iframe=Yes&email=janani@quantumleap.co.in" /></ProtectedRoute>} />
        <Route path="/mymba/community" element={<ProtectedRoute><TextIframe url="https://www.qloneapp.com/version-test/rajesh_test?menu=MBA%20Community&panel=Operation&iframe=Yes&email=janani@quantumleap.co.in" /></ProtectedRoute>} />
        <Route path="/mymba/sessions" element={<ProtectedRoute><TextIframe url="https://www.qloneapp.com/version-test/rajesh_test?menu=Sessions&panel=Operation&iframe=Yes&email=janani@quantumleap.co.in" /></ProtectedRoute>} />
        <Route path="/mymba/mydocs" element={<ProtectedRoute><TextIframe url="https://www.qloneapp.com/version-test/rajesh_test?menu=My%20Docs&panel=Operation&iframe=Yes&email=janani@quantumleap.co.in" /></ProtectedRoute>} />

        {/* Event */}
        <Route path="/event" element={<ProtectedRoute><EventDashboard /></ProtectedRoute>} />
        <Route path="/event/gap" element={<ProtectedRoute><GapProgram /></ProtectedRoute>} />
        <Route path="/event/mba" element={<ProtectedRoute><MBAProgram /></ProtectedRoute>} />
        <Route path="/mmp-event" element={<ProtectedRoute><MMPDashboard /></ProtectedRoute>} />
        <Route path="/bma-event" element={<ProtectedRoute><BMADashboard /></ProtectedRoute>} />
        <Route path="/oli-event" element={<ProtectedRoute><OLIEventDashboard /></ProtectedRoute>} />
        <Route path="/tpp-event" element={<ProtectedRoute><TTPProgram /></ProtectedRoute>} />
        <Route path="/pmp-event" element={<ProtectedRoute><PMPProgram /></ProtectedRoute>} />

          <Route path="/mma-event" element={<ProtectedRoute><MMAEventDashboard /></ProtectedRoute>} />

        <Route path="/mmp-event/mba" element={<ProtectedRoute><MBAProgram /></ProtectedRoute>} />




        


        {/* Event Registration */}
        <Route path="/event-details" element={<ProtectedRoute><EventDetail /></ProtectedRoute>} />


        <Route path="*" element={<ProtectedRoute><PageNotFound /></ProtectedRoute>} />

        {/* Help */}
        <Route path="/help-center" element={<AppHelpCenter />} />
        <Route path="/help-content" element={<FAQsContent />} />


        <Route path="/event-zoom-meeting" element={<ProtectedRoute isZoom={true}><ZoomSdkPage /></ProtectedRoute>} />
        <Route path="/gap-kyc" element={<GapKyc />} />
        <Route path="/mba-kyc" element={<MBAKyc />} />
        

        <Route path="/video-player" element={<VideoPlayer />} />
        <Route path="/auto/login" element={<AutoLogin />} />

        <Route path="/profile/guest-ticket/:id" element={<GuestTicket />} />


      </Routes>
  );
};

export default AllRoutes;

