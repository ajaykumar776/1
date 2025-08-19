import React, { useState, useEffect } from "react";
import searchIcon from "assets/icons/searchIcon.svg";
import deleteIcon from "assets/icons/deleteTableIcon.svg";
import { useNavigate } from "react-router-dom";
import { getAllServicesBySellerType, updateService } from "services/bazaarApi";
import { useToast } from "components/shared/ToastManager";
import { DeleteModel, StatusModel } from "./ServiceModel";
import moment from "moment";
import editIcon from '../../../assets/icons/editPen.svg'
import noservice from "../../../assets/images/bazaar/noServices.svg";
import emptyimg from "assets/images/bazaar/emptyImg.svg";


const ServiceTable = ({ actioHandler }) => {
  const [services, setServices] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isDelete, setIsDelete] = useState(false);
  const [statusModal, setstatusModal] = useState(false);
  const [selectedServiceId, setSelectedServiceId] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState(null);

  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const showToast = useToast();
  const limit = 10;

  const fetchServices = async (isLoadMore = false, currentPage = page) => {
    setLoading(true);
    try {
      const params = {
        type: "seller",
        page: currentPage,
        limit,
        ...(searchQuery.trim() && { title: searchQuery.trim() }),
      };
      const res = await getAllServicesBySellerType(params);
      const newServices = res?.response?.data || [];
      setServices((prev) =>
        isLoadMore ? [...prev, ...newServices] : newServices
      );
      setHasMore(newServices.length === limit);
    } catch (error) {
      showToast(error.message || "Failed to fetch services", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setPage(1);
    fetchServices(false, 1);
  }, [searchQuery]);

  const handleViewMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchServices(true, nextPage);
  };

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
  };

  const updateServiceStatus = async (id, status) => {
    try {
      const res = await updateService(id, { status });
      if(res.status){
          setServices((prev) =>
          prev.map((item) => (item._id === id ? { ...item, status } : item))
        );
        showToast(res.message || "Status updated", "success");
        actioHandler();
      }else{
        showToast(res.message || "Failed to update status", "error");
      }
      
    } catch (err) {
      showToast("Error updating status", "error");
    }
  };

  const handleUpdateStatus = (id, currentStatus) => (e) => {
    const newStatus = e.target.value;
    if (newStatus === "inactivate") {
      setSelectedServiceId(id);
      setSelectedStatus("inactivate");
      setstatusModal(true);
    } else {
      updateServiceStatus(id, newStatus);
    }
  };

  const handleEdit = (service) => {
    navigate("/seller/addservice", { state: { service } });
  };

  return (
    <div className="bg-white max-w-[1130px] mx-5 md:mx-auto mt-5 rounded-2xl border border-[#EAEAEA] shadow-md overflow-hidden">
      {/* Header */}
      <div className="border-b border-[#EAEAEA] flex flex-col md:flex-row justify-between items-center px-4 py-4 gap-3">
        <div className="flex items-center gap-3 w-full md:w-auto">
          <h2 className="text-[#000] text-base md:text-[20px] font-semibold">
            Services Listing
          </h2>
          <div className="border border-[#E0E0E0] h-[40px] p-2 flex items-center rounded-[8px] w-full md:w-[375px]">
            <img src={searchIcon} alt="search" className="w-5 h-5 mr-2" />
            <input
              type="text"
              placeholder="Search for services or product by name"
              value={searchQuery}
              onChange={handleSearch}
              className="w-full text-sm outline-none bg-transparent"
            />
          </div>
        </div>

        <button
          onClick={() => navigate("/seller/addservice")}
          className="bg-black text-white py-2 px-5 rounded-lg text-sm font-semibold"
        >
          + Add New
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead className="bg-[#F9F9F9] sticky top-0">
            <tr>
              {[
                "Service/Product",
                "Status",
                "Views",
                "Date Created",
                "Action",
              ].map((col, idx) => (
                <th
                  key={idx}
                  className="px-4 py-6 text-left text-base font-medium text-[#666]"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white">
            {loading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <ServiceRowSkeleton key={i} />
              ))
            ) : services?.length > 0 ? (
              services?.map((row) => {
                const validBanner = row.images?.find((img) => img)

                return(
                  

                <tr key={row?._id} className="border-b hover:bg-gray-50 ">
                  <td className="p-4 flex items-center gap-4 max-w-[350px] w-full ">
                    <div className="w-[130px] h-[80px] rounded-lg overflow-hidden">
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
                    <span className="text-sm text-left">
                      {row?.title}
                    </span>
                  </td>

                  <td className="p-4 text-left ">
                    {row?.status != "draft" ? (
                      <select
                        value={row?.status}
                        onChange={handleUpdateStatus(row?._id, row?.status)}
                        className={`px-2 py-1 text-sm rounded-md capitalize cursor-pointer ${row?.status === "active"
                            ? "bg-[#EAFAE4] text-[#5EC064]"
                            : "bg-[#FFE7E4] text-[#EB4143]"
                          }`}
                      >
                        <option value="active">Active</option>
                        <option value="inactivate">Deactivate</option>
                      </select>
                    ) : (
                      <span className="bg-[#EEF4FF] text-[#094ED2] text-sm rounded-md  px-3 py-1">
                        {row?.status}
                      </span>
                    )}
                  </td>

                  <td className="p-4 text-sm  min-w-[100px] text-left pl-10">
                    {row?.view_count}
                  </td>
                  <td className="p-4 text-sm  min-w-[220px] text-left">
                    {moment(row.createdAt)?.format("DD MMMM, YYYY hh:mm A")}
                  </td>

                  <td className="   min-w-[220px]  ">
                    <div className="flex items-center gap-x-7 justify-start ml-4">
                       <img
                      src={deleteIcon}
                      alt="Delete"
                      className="cursor-pointer "
                      onClick={() => {
                        setSelectedServiceId(row._id);
                        setIsDelete(true);
                      }}
                    />
                    <button
                      onClick={() => handleEdit(row)}
                      className="text-[#3D3D3D] border border-[#3D3D3D] rounded-md px-2 py-[8px] text-sm flex items-center gap-x-2"
                    >
                      <img src={editIcon} alt="editIcon" />

                      Edit
                    </button>
                    </div>
                  </td>


                </tr>
              )
              })
            ) : (
              <tr>
                <td
                  colSpan={5}
                  className="text-center py-6 text-sm text-gray-500"
                >
                  <div className="justify-center flex items-center flex-col">
                    <img src={noservice} alt="no service" />
                    <div className="text-[#666666] text-[14px] leading-[130%] mt-3">
                      No Service Available
                    </div>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* View More */}
      {hasMore && (
        <div className="flex justify-center py-4">
          <button
            onClick={handleViewMore}
            disabled={loading}
            className="bg-black text-white px-6 py-2 rounded-lg text-sm font-semibold"
          >
            {loading ? "Loading..." : "View More"}
          </button>
        </div>
      )}

      {/* Delete Modal */}
      {isDelete && selectedServiceId && (
        <DeleteModel
          isDelete={isDelete}
          setIsDelete={setIsDelete}
          serviceId={selectedServiceId}
          actioHandler={actioHandler}
          setServices={setServices}
        />
      )}

      {/* Status Change Confirmation Modal */}
      {statusModal && selectedServiceId && (
        <StatusModel
          isDelete={statusModal}
          setstatusModal={setstatusModal}
          onConfirm={() => {
            updateServiceStatus(selectedServiceId, selectedStatus);
            setstatusModal(false);
          }}
        />
      )}
    </div>
  );
};

export default ServiceTable;

const ServiceRowSkeleton = () => {
  return (
    <tr className="border-b animate-pulse">
      <td className="p-4">
        <div className="flex items-center gap-4">
          <div className="bg-gray-300 rounded-lg w-[80px] h-[48px]" />
          <div className="h-4 w-32 bg-gray-200 rounded" />
        </div>
      </td>
      <td className="p-4">
        <div className="h-6 w-24 bg-gray-200 rounded" />
      </td>
      <td className="p-4">
        <div className="h-4 w-10 bg-gray-200 rounded" />
      </td>
      <td className="p-4">
        <div className="h-4 w-24 bg-gray-200 rounded" />
      </td>
      <td className="p-4 flex gap-3">
        <div className="h-6 w-6 bg-gray-200 rounded" />
        <div className="h-6 w-12 bg-gray-200 rounded" />
      </td>
    </tr>
  );
};
