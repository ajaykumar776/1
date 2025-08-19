import React, { lazy, useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import DelayedSuspense from "./DelayedSuspense";
import { checkBuyerPendingOrder } from "services/bazaarApi";
import NextstepDeal from "components/bazaar/common/NextstepDeal";
const NavBazaar = lazy(() => import("components/bazaar/common/NavBazaar"));

const HomeBuyerSkeleton = () => {


    return (
        <div className="animate-pulse space-y-8">
            <div className="flex justify-between items-center px-3 py-2 border-b">
                {/* Menu items */}
                <div className="flex space-x-4">
                    {[...Array(4)].map((_, i) => (
                        <div key={i} className="h-10 w-[50px]  md:w-[100px] bg-gray-200 rounded-md" />
                    ))}
                </div>

                {/* Toggle Buttons */}
                <div className="flex space-x-2">
                    <div className="h-10 w-[50px]  md:w-[100px] bg-gray-200 rounded-md" />
                </div>
            </div>

            {/* Hero Section Placeholder */}
            <div className="h-[200px] md:h-[300px] bg-gray-200 rounded-xl mx-2" />

            {/* Search Input */}
            <div className="max-w-[600px] mx-auto">
                <div className="h-10 bg-gray-200 rounded-full" />
            </div>

            {/* Tags Placeholder */}
            <div className="flex justify-center gap-3 mt-4">
                {[...Array(3)].map((_, idx) => (
                    <div key={idx} className="h-8 w-24 bg-gray-200 rounded-full" />
                ))}
            </div>

            {/* Best Services Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 px-3 md:px-5">
                {[...Array(4)].map((_, idx) => (
                    <div key={idx} className="h-[180px] bg-gray-200 rounded-xl" />
                ))}
            </div>

            {/* Discover Sellers Section */}
            <div className="h-[250px] md:h-[350px] bg-gray-200 w-full rounded-xl mt-8" />

            {/* FAQ Section */}
            <div className="max-w-[800px] mx-auto">
                {[...Array(3)].map((_, idx) => (
                    <div
                        key={idx}
                        className="h-16 bg-gray-200 rounded-md my-3"
                    />
                ))}
            </div>
        </div>
    );
};

const BazaarBuyerLayout = () => {

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [appointmentData, setAppointmentData] = useState([]);
    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await checkBuyerPendingOrder();
                setAppointmentData(res.response.data);
                if (res?.response?.data) {
                    setIsModalOpen(true);
                }
            } catch (error) {
                console.error("Error fetching data:", error);
            }
        };

        fetchData();
    }, []);
    return (
        <div className="bg-white font-inter  flex flex-col max-w-[1220px] mx-auto">
            <div className="sticky top-0 z-10 bg-white border-b border-grey-500">
                <DelayedSuspense fallback={<HomeBuyerSkeleton />} delay={500}>
                    <NavBazaar />
                </DelayedSuspense>
            </div>

            {/* Scrollable Content Area */}
            <div className="flex-1  scrollbar-hide">
                <DelayedSuspense fallback={<HomeBuyerSkeleton />} delay={500}>
                    {/* Main content goes here */}
                    {isModalOpen ? (
                        <NextstepDeal
                            isopen={true}
                            data={appointmentData}
                            onClose={() => setIsModalOpen(false)}
                            onSuccess={() => {
                                return setIsModalOpen(false);
                            }}
                        />
                    ) : <Outlet />}
                    
                </DelayedSuspense>
            </div>
        </div>
    );
};


export default BazaarBuyerLayout;  