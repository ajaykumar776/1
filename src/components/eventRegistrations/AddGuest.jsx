import React, { useState } from "react";
import ArrowRight from "assets/IconComponents/ArrowRight";
import { TransferIcon } from "assets/IconComponents/EventIcons";
import InputField from "components/gap_kyc/InputField";
import SelectInput from "components/shared/SelectInput";
import { useToast } from "components/shared/ToastManager";
import { TransferTciket } from "services/offlineEventApi";
import { fetchEvents } from "@feature/slice/eventsSlice";
import { useDispatch } from "react-redux";

const AddGuest = ({ ticket, setAddGuest, addGuest  ,setShowTransferModal}) => {
  const dispatch = useDispatch();
  const [formState, setFormState] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
  });

  const [relationship, setRelationship] = useState("");
  const [otherRelationship, setOtherRelationship] = useState("");
  const [errors, setErrors] = useState({});

  const showToast = useToast();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormState((prevState) => ({
      ...prevState,
      [name]: value,
    }));
    setErrors((prevState) => ({
      ...prevState,
      [name]: "",
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { firstName, lastName, email, phoneNumber } = formState;
    const newErrors = {};

    if (!firstName) newErrors.firstName = "First name is required";
    if (!lastName) newErrors.lastName = "Last name is required";
     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email) {
    newErrors.email = "Email is required";
  } else if (!emailRegex.test(email)) {
    newErrors.email = "Please enter a valid email address";
  }

  // Phone number validation - digits, optional +, length 7-15
  const phoneRegex = /^\+?[0-9]{7,10}$/;
  if (!phoneNumber) {
    newErrors.phoneNumber = "Phone number is required";
  } else if (!phoneRegex.test(phoneNumber)) {
    newErrors.phoneNumber = "Please enter a valid phone number";
  }


    if (!relationship) newErrors.relationship = "Relationship is required";
    if (relationship === "other" && !otherRelationship) {
      newErrors.otherRelationship = "Please specify the relationship";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    const payload = {
      ticketId: ticket._id,
      fromUserId: ticket.user_id,
      guestUser: {
        fname: formState.firstName,
        lname: formState.lastName,
        email: formState.email,
        phone: formState.phoneNumber,
        relation: relationship === "other" ? otherRelationship : relationship,
      },
    };

    console.log("Form submitted:", payload);
    const udpateGuestUser = await TransferTciket(payload);
    if (udpateGuestUser.status) {
      dispatch(fetchEvents());
      showToast("Guest added successfully", "success");
      setAddGuest(false);
      setShowTransferModal(false)
    } else {
      showToast(udpateGuestUser.message, "error");
      return null;
    }
  };

  const relationshipOptions = [
    { value: "Business Partner", label: "Business Partner" },
    { value: "Team Member", label: "Team Member" },
    { value: "Family Member", label: "Family Member" },
    // { value: "other", label: "Other" },
  ];

  const handleRelationshipChange = (e) => {
    setRelationship(e.target.value);
    setErrors((prevState) => ({
      ...prevState,
      relationship: "",
    }));
  };

  const isFormValid =
    formState.firstName &&
    formState.lastName &&
    formState.email &&
    formState.phoneNumber &&
    relationship &&
    (relationship !== "other" || otherRelationship);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="py-3 px-2 sm:px-5 w-full md:w-[432px] h-full md:h-auto bg-white md:rounded-2xl overflow-y-scroll md:max-h-[90vh]">
        <div className="flex items-center my-2">
          <span
            className="cursor-pointer rotate-180"
            onClick={() => { setAddGuest(false); setShowTransferModal(true); }}
          >
            <ArrowRight color="#000" />
          </span>
          <h2 className="font-semibold text-[20px] ml-2">Add Guest Details</h2>
        </div>
        <form onSubmit={handleSubmit} className="mt-2">
          <InputField
            label="First Name"
          placeholder="Type here"
            name="firstName"
            value={formState.firstName}
            onChange={handleInputChange}
            error={errors.firstName}
          />
          <InputField
            label="Last Name"
          placeholder="Type here"
            name="lastName"
            value={formState.lastName}
            onChange={handleInputChange}
            error={errors.lastName}
          />
          <InputField
            label="Email Address"
            placeholder="Type here"
            name="email"
            value={formState.email}
            onChange={handleInputChange}
            error={errors.email}
          />
          <InputField
            label="Phone Number"
            placeholder="Type here"
            name="phoneNumber"
            value={formState.phoneNumber}
            onChange={handleInputChange}
            error={errors.phoneNumber}
          />
          <SelectInput
            id="relationship"
            label="Relationship"
            options={relationshipOptions}
            value={relationship}
            onChange={handleRelationshipChange}

            placeholder="Select here"
            className={`h-[44px] ${
              errors.relationship ? "border-red-500" : "border-gray-300"
            }`}
            error={errors.relationship}
          />
          <div className="mt-3  ">
            {relationship === "other" && (
              <InputField
                label="Please specify"
                placeholder="Specify relationship"
                name="otherRelationship"
                value={otherRelationship}
                onChange={(e) => setOtherRelationship(e.target.value)}
                error={errors.otherRelationship}
              />
            )}
          </div>

          <div
            className={`"my-5 space-y-2" ${
              relationship === "other" ? "my-5" : "mb-10 mt-14"
            }`}
          >
            <button
              type="submit"
              className={`rounded-md w-full h-[38px] md:h-[44px] flex justify-center items-center gap-2 ${
                isFormValid
                  ? "bg-[#1C1C1C] text-white"
                  : "bg-[#E0E0E0] cursor-not-allowed"
              }`}
              disabled={!isFormValid}
            >
              <TransferIcon isActive={isFormValid} />
              Transfer Ticket
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddGuest;







// separete component






export const AddGuestDetails = ({ addGuestdetails, setAddGuestDetails }) => {
  if (!addGuestdetails) return null;
  const {fname = "",lname = "",email = "",phone = "",relation = ""} = addGuestdetails?.transferTicket?.guest_user

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="py-5 px-2 sm:px-5 w-full md:w-[432px] h-full md:h-auto bg-white md:rounded-2xl overflow-y-scroll md:max-h-[90vh]">
        <div className="flex items-center my-2">
          <h2
            className="cursor-pointer rotate-180"
            onClick={() => setAddGuestDetails(false)}
          >
            <ArrowRight color="#000" />
          </h2>
          <h2 className="font-semibold text-[20px] ml-2">Guest Details</h2>
        </div>

        <div className="space-y-4 px-2 py-8 text-left">
          <div>
            <h2 className="text-[#666666] text-sm">First Name</h2>
            <p className="text-[#141414] text-base font-medium">{fname || "-"}</p>
          </div>
          <div>
            <h2 className="text-[#666666] text-sm"> Last Name</h2>
            <p className="text-[#141414] text-base font-medium">{lname || "-"}</p>
          </div>{" "}
          <div>
            <h2 className="text-[#666666] text-sm">Email Address</h2>
            <p className="text-[#141414] text-base font-medium">{email || "-"}</p>
          </div>{" "}
          <div>
            <h2 className="text-[#666666] text-sm">Phone number</h2>
            <p className="text-[#141414] text-base font-medium">{phone || "-"}</p>
          </div>
          <div>
            <h2 className="text-[#666666] text-sm">Relationship</h2>
            <p className="text-[#141414] text-base font-medium">{relation || "-"}</p>
          </div>
        </div>
        {addGuestdetails?.transferTicket?.transfer_status === "pending" && <PendingMessage  setAddGuestDetails={setAddGuestDetails}  />}
        {addGuestdetails?.transferTicket?.transfer_status === "accepted" && <AcceptedMessage setAddGuestDetails={setAddGuestDetails} />}
      </div>
    </div>
  );
};

const PendingMessage = ({setAddGuestDetails}) => {
  return (
    <div className="flex bg-[#094ED2] rounded-lg text-[#FFFFFF]  my-3 items-center h-[40px] md:h-[48px] p-3 gap-2 mx-1 ">
      <div className="w-8 h-8 shrink-0 flex justify-center items-center bg-[#FFFFFF33] rounded-full ">
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect width="32" height="32" rx="16" fill="#E6EDFB" />
          <path
            d="M24.3346 16.0003C24.3346 20.6003 20.6013 24.3337 16.0013 24.3337C11.4013 24.3337 7.66797 20.6003 7.66797 16.0003C7.66797 11.4003 11.4013 7.66699 16.0013 7.66699C20.6013 7.66699 24.3346 11.4003 24.3346 16.0003Z"
            stroke="#094ED2"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M19.0914 18.6495L16.5081 17.1078C16.0581 16.8411 15.6914 16.1995 15.6914 15.6745V12.2578"
            stroke="#094ED2"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <span className=" text-sm font-medium">
        You will receive a notification once reviewed!
      </span>

      <div
      onClick={() => setAddGuestDetails(false)} className="shrink-0 text-[#FFFFFF] text-sm font-medium underline cursor-pointer">
        Got it
      </div>
    </div>
  );
};

const AcceptedMessage = ({setAddGuestDetails}) => {
  return (
    <div className="flex bg-[#5EC064] rounded-lg  items-center h-[40px] md:h-[48px] px-3 py-4 gap-2 mx-1 ">
      <div className="w-8 h-8 shrink-0 flex justify-center items-center bg-[#FFFFFF33] rounded-full ">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 2.25C10.0716 2.25 8.18657 2.82183 6.58319 3.89317C4.97982 4.96451 3.73013 6.48726 2.99218 8.26884C2.25422 10.0504 2.06114 12.0108 2.43735 13.9021C2.81355 15.7934 3.74215 17.5307 5.10571 18.8943C6.46928 20.2579 8.20656 21.1865 10.0979 21.5627C11.9892 21.9389 13.9496 21.7458 15.7312 21.0078C17.5127 20.2699 19.0355 19.0202 20.1068 17.4168C21.1782 15.8134 21.75 13.9284 21.75 12C21.7473 9.41498 20.7192 6.93661 18.8913 5.10872C17.0634 3.28084 14.585 2.25273 12 2.25ZM16.2806 10.2806L11.0306 15.5306C10.961 15.6004 10.8783 15.6557 10.7872 15.6934C10.6962 15.7312 10.5986 15.7506 10.5 15.7506C10.4014 15.7506 10.3038 15.7312 10.2128 15.6934C10.1218 15.6557 10.039 15.6004 9.96938 15.5306L7.71938 13.2806C7.57865 13.1399 7.49959 12.949 7.49959 12.75C7.49959 12.551 7.57865 12.3601 7.71938 12.2194C7.86011 12.0786 8.05098 11.9996 8.25 11.9996C8.44903 11.9996 8.6399 12.0786 8.78063 12.2194L10.5 13.9397L15.2194 9.21937C15.2891 9.14969 15.3718 9.09442 15.4628 9.0567C15.5539 9.01899 15.6515 8.99958 15.75 8.99958C15.8486 8.99958 15.9461 9.01899 16.0372 9.0567C16.1282 9.09442 16.2109 9.14969 16.2806 9.21937C16.3503 9.28906 16.4056 9.37178 16.4433 9.46283C16.481 9.55387 16.5004 9.65145 16.5004 9.75C16.5004 9.84855 16.481 9.94613 16.4433 10.0372C16.4056 10.1282 16.3503 10.2109 16.2806 10.2806Z"
            fill="white"
          />
        </svg>
      </div>

      <span className="text-[#FFFFFF] text-sm font-medium">
     Success! Your ticket has been sent to your guest via Email and WhatsApp.
      </span>

      <div 
      onClick={() => setAddGuestDetails(false)}
       className="shrink-0 text-[#FFFFFF] text-sm font-medium underline cursor-pointer">
        Got it
      </div>
    </div>
  );
};
