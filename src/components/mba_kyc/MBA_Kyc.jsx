
import React, { useState, useCallback } from "react";
import logoAone from "../../assets/logoAone.svg";
import classNames from "classnames";
import thankYou from "../../assets/icons/event/thankYou.svg";
import InputField from "components/gap_kyc/InputField";
import PersonalDetailsMba from "./PersonalDetailsMba";
import BusinessDetailsMba from "./BusinessDetailsMba";
import PaymentsMadeMba from "./PaymentsMadeMba";
import { checkUserEmail } from "services/user_api";

const MBAKyc = () => {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [isEmailValid, setIsEmailValid] = useState(false);
  const [emailError, setEmailError] = useState(null);
  const [formData, setFormData] = useState({});
  const [formErrors, setFormErrors] = useState({});

  const handleEmailChange = useCallback((e) => {
    const emailValue = e.target.value;
    setEmail(emailValue);
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue);
    setIsEmailValid(isValid);
    setEmailError(!isValid ? "Please enter a valid email address." : null);
  }, []);

  
  const fetchEmailExists = useCallback(async () => {
    
  }, [email]);

  const handleEmailSubmit = useCallback(async(e) => {
    e.preventDefault();
    if (isEmailValid) {
      try {
        const response = await checkUserEmail({ email });
        if (response.data.exists) {
          setFormData((prevData) => ({ ...prevData, email }));
          setStep(2);
        }
      } catch (error) {
      }

    } else {
      setEmailError("Please enter a valid email address.");
    }
  }, [isEmailValid]);

  const validateForm = useCallback((fields) => {
    let errors = {};
    Object.keys(fields).forEach((key) => {
      if (!fields[key]) {
        errors[key] = "This field is required";
      }
    });
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  }, []);

  const handleNextStep = useCallback((data) => {
    if (validateForm(data)) {
      setFormData((prevFormData) => ({ ...prevFormData, ...data }));
      setStep(step + 1);
    }
  }, [step, validateForm]);

  const handlePreviousStep = useCallback(() => setStep(step - 1), [step]);

  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <div className="text-left space-y-5">
            <img src={logoAone} alt="logoAone" />
            <h2 className="text-[18px] font-semibold">
              Please enter your registered Email ID
            </h2>
            <form onSubmit={handleEmailSubmit}>
              <InputField
                label="Email"
                type="email"
                name="email"
                value={email}
                onChange={handleEmailChange}
                placeholder="Enter your email"
                error={emailError}
                required
              />
              <button
                type="submit"
                className={classNames(
                  "bg-[#141414] text-white w-full rounded-full py-2"
                )}
              >
                Next
              </button>
            </form>
          </div>
        
         
          
        );
      case 2:
        return (
          <PersonalDetailsMba
            onNext={handleNextStep}
            onBack={handlePreviousStep}
            errors={formErrors}
            setFormErrors={setFormErrors}
          />
          
        );
      case 3:
        return (
          <BusinessDetailsMba
            onNext={handleNextStep}
            onBack={handlePreviousStep}
            errors={formErrors}
            setFormErrors={setFormErrors}
          />
        );
      case 4:
        return (
          <PaymentsMadeMba
            onNext={handleNextStep}
            onBack={handlePreviousStep}
            errors={formErrors}
            setFormErrors={setFormErrors}
          />
        );
      case 5:
        return (
          <div className="text-[14px] sm:text-[18px] font-medium leading-[135%] space-y-7">
            <img src={thankYou} alt="thankYou" className="mx-auto" />
            <h1>Thank You for submitting the form</h1>
            <p>
              Our executive will reach out to you to verify the information
              shared by you and help you for your onboarding process.
            </p>
            <p className="w-[80%] mx-auto">
              Meanwhile, if you have any concerns or questions reach out to our
              Customer Experience Team on support@quantumleap.co.in or for
              domestic 07969798400 and for international +917969798400 between
              Monday - Friday (10:30 AM - 5:30 PM).
            </p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="bg-white">
      <div className="max-w-[1200px] border mx-auto min-h-screen overflow-y-scroll p-10">
        <div className="my-4 space-y-7">
          <h2 className="text-[40px] font-bold leading-[120%]">
          Mastermind for Business Acceleration (MBA)
          </h2>
          <h6 className="text-[24px] font-semibold leading-[120%]">
            Know Your Customer
          </h6>
        </div>
        {renderStepContent()}
      </div>
    </div>
  );
};

export default MBAKyc;
