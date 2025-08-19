import React, { useEffect } from "react";
import Layout from "../components/layout/Layout";
import Empowering from "../components/landingPage/Empowering";
import Growthsets from "../components/landingPage/Growthsets";
// import Benefit from '../components/landingPage/Benefit';
import GotQuestions from "../components/landingPage/GotQuestions";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import { useToast } from "components/shared/ToastManager";
import { useLocation } from "react-router-dom";

const HomeComponent = () => {
  const navigate = useNavigate();
  const token = Cookies.get("ql_token");

  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const error = queryParams.get("error");
  const showToast = useToast();

  useEffect(() => {
    if (error) {
      showToast(error, "error");
    }
  }, []);

  useEffect(() => {
    if (token) {
      navigate("/");
    }
  }, [token, navigate]);

  return (
    <Layout>
      <Empowering />
      <Growthsets />
      {/* <Benefit /> */}
      <GotQuestions />
    </Layout>
  );
};

export default HomeComponent;
