import React from "react";
import { useParams } from "react-router-dom";
import ConProfile from "../components/connext/conProfile";

const ConnextProfile = () => {
  const { userId } = useParams();

  return (
    <div className="">
      <ConProfile userId={userId} />
    </div>
  );
};

export default ConnextProfile;
