import { updatePostkey } from "@feature/slice/postSlice";
import { useToast } from "components/shared/ToastManager";
import React from "react";
import { useDispatch } from "react-redux";
import { connectionReject } from "services/connextApi";
import removeConnectionimg from "../../../assets/icons/removeConnection.svg";
import CommonBtn from "components/shared/CommonBtn";


const RemoveConnection = ({closeModal ,connection_id ,post_id}) => {
  const showToast = useToast();
  const dispatch = useDispatch();
  const handleAction = async () => {
    const res = await connectionReject(connection_id);
    if (res?.status) {
      showToast("Connection has been Removed", "success");
      dispatch(
        updatePostkey({ postId: post_id, key: "connection_status", value: 0 })
      );
      closeModal();

    }
        window.location.reload();

  };
  return (
    <div>
      {" "}
      <div className="text-center flex justify-center items-center flex-col p-3 md:p-6">
        {/* <h2 className="text-[18px] font-bold">Delete Post</h2> */}
        <img
          src={removeConnectionimg}
          alt="removeConnection"
          className="w-[80px] h-[80px] rounded-lg my-4"
        />
        <div className="text-[24px] font-bold text-[#141414]  leading-[135%] mb-4">
          Are you sure you want to remove connection?
        </div>
      </div>
      <div className="w-full space-y-4 px-10 py-5 bg-[#F7F7FB]">
        <CommonBtn onClick={() => handleAction(false)} label="Remove" />
        <CommonBtn
          onClick={() => closeModal(false)}
          label="Cancel"
          variant="secondary"
        />
      </div>
    </div>
  );
};

export default RemoveConnection;
