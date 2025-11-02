import React,{useState,useEffect} from "react";
import { ContainerFluid, Container, HeaderHelmet,Loader } from "@UI";
import { useDispatch, useSelector } from "react-redux";
import { fetchStaticContent } from "@store/staticContentSlice";
import { languageState } from "@store/translationSlice";
import {renderStaticHTML} from "@helper";
import {
  closeLoginModel,
  closeSignupModel,
  closeEmailModel,
  closeVerificationModel,
  closeResendPasswordModel,
  closeVerifyNumberModel,
  closeOTPInputModel,
} from "@store/modelSlice";
const LegalInformation = () => {
  const dispatch = useDispatch();
  const lang = useSelector(languageState);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 720);
  const status = useSelector((state) => state?.staticContent?.status);
  const StaticData = useSelector(
    (state) => state?.staticContent?.StaticContentData
  );
  const StaticDataObject = StaticData[0];
  const closeModels = () => {
    dispatch(closeOTPInputModel());
    dispatch(closeVerifyNumberModel());
    dispatch(closeResendPasswordModel());
    dispatch(closeVerificationModel());
    dispatch(closeEmailModel());
    dispatch(closeLoginModel());
    dispatch(closeSignupModel());
  };
  useEffect(() => {
    dispatch(fetchStaticContent("Terms of Use"));
    closeModels();
  }, []);
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 720);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);
  return (
    <ContainerFluid>
      <HeaderHelmet>
        <meta name="title" content="" />
        <meta name="description" content="" />
        <meta name="keywords" content="" />
        <title>Lisit | Terms Of Use</title>
      </HeaderHelmet>
      <Container className="my-6 px-4 md:px-0">
        {status === "loading" ? (
          <div className="h-[50vh] flex justify-center items-center">
            <Loader />
          </div>
        ) : (
          <div
            dangerouslySetInnerHTML={renderStaticHTML(
              isMobile,
              lang,
              StaticDataObject
            )}
            className={` ${lang === "en" ? "font-Montserrat" : "font-Tajawal"}`}
          />
        )}
      </Container>
    </ContainerFluid>
  );
};

export default LegalInformation;
