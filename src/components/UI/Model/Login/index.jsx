import React, { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast"; // Import toast
import { useDispatch, useSelector } from "react-redux";
import { login, FontAwesomeIcon, faFacebook } from "@Asset";
import { useGoogleLogin } from "@react-oauth/google";
import { AuthButton, TermsAndConditions, Wrapper } from "../UI";
import { H2, Cross, Card, Email, Google } from "@UI";
import { auth, provider } from "@utilities";
import { clientBaseURL, clientEndPoints } from "@api/constants";
import { setEmail } from "@store/authSlice";
import { userLoggedIn } from "@store/loginSlice";
import { LazyLoadImage } from "react-lazy-load-image-component";
import { signInWithPopup, FacebookAuthProvider } from "firebase/auth";
import useTranslate from "@hooks/useTranslate"; //(import hook)
import { languageState } from "@store/translationSlice";
import { FCMTokenState } from "../../../../store/loginSlice";
const Login = ({ closeModel, openModel, openEmailModalFunc }) => {
  const dispatch = useDispatch();
  const { t } = useTranslate();
  const lang = useSelector(languageState);
  const [profilePicture, setProfilePicture] = useState("");
  const FCToken = useSelector(FCMTokenState);

  const googleLogin = useGoogleLogin({
    onSuccess: async (response) => {
      try {
        const res = await axios.get(
          "https://www.googleapis.com/oauth2/v3/userinfo",
          {
            headers: {
              Authorization: `Bearer ${response.access_token}`,
            },
          }
        );
        if (res.status >= 200 && res.status < 300) {
          try {
            const response = await clientBaseURL.post(
              clientEndPoints.googleLogin,
              {
                data: {
                  displayName: res?.data?.name,
                  email: res?.data?.email,
                  id: res?.data?.sub,
                  photoUrl: res?.data?.picture,
                  erverAuthCode: null,
                  webFcmToken: FCToken || null,
                },
              }
            );

            if (response.status >= 200 && response.status < 300) {
              dispatch(setEmail(res?.data?.email));
              const { user, token } = response?.data;
              localStorage.setItem("token", token);

              dispatch(userLoggedIn({ userData: user, token: token }));
              toast.success(
                lang === "en"
                  ? response?.data?.message
                  : response?.data?.message_ar
              );
              closeModel();
            }
          } catch (error) {
            if (error?.response) {
              toast.error(
                error?.response?.data?.error || error?.response?.data?.message
              );
            }
          }
        }
      } catch (error) {
        if (error?.response) {
          toast.error(
            error?.response?.data?.error || error?.response?.data?.message
          );
        }
      }
    },
  });

  const handleFacebookLogin = () => {
    signInWithPopup(auth, provider)
      .then(async (result) => {
        if (result) {
          try {
            const response = await clientBaseURL.post(
              clientEndPoints.facebookLogin,
              {
                data: {
                  name: result?.user?.displayName,
                  email: result?.user?.email,
                  pictureUrl: result?.user?.photoURL,
                  Mobilefcmtoken: null,
                },
              }
            );

            if (response.status >= 200 && response.status < 300) {
              dispatch(setEmail(result?.user?.email));
              const { user, token } = response?.data;
              localStorage.setItem("token", token);

              dispatch(userLoggedIn({ userData: user, token: token }));
              toast.success(
                lang === "en"
                  ? response?.data?.message
                  : response?.data?.message_ar
              );
              closeModel();
            }
          } catch (error) {
            if (error?.response) {
              toast.error(
                error?.response?.data?.error ||
                  error?.response?.data?.message ||
                  "Error adding user,Please try again."
              );
            }
          }
        }
        // This gives you a Facebook Access Token. You can use it to access the Facebook API.
        // const credential = FacebookAuthProvider.credentialFromResult(result);
        // const accessToken = credential.accessToken;

        // const uid = result.user.providerData[0].uid;
        // const pictureURL = `https://graph.facebook.com/${uid}/picture`;

        // // Get the profile picture using axios
        // fetch(pictureURL, {
        //   method: "POST",
        //   body: JSON.stringify({ url: pictureURL }),
        //   headers: {
        //     "Content-Type": "application/json",
        //     Authorization: `Bearer ${accessToken}`,
        //   },
        // })
        //   .then((response) => {
        //     // setProfilePicture(URL.createObjectURL(blob));

        //     console.log("blob", response);
        //   })
        //   .catch((error) => {
        //     console.error("Error fetching profile picture:", error);
        //   });
      })
      .catch((error) => {
        if (error?.response) {
          toast.error(
            error?.response?.data?.error || error?.response?.data?.message
          );
        }
      });
  };
  return (
    <Card
      className="relative w-full max-w-md mx-4 rounded-md"
      closeModel={closeModel}
    >
      <div className="flex justify-center  relative mb-4">
        <LazyLoadImage
          src={profilePicture ? profilePicture : login}
          alt="listit"
          className="w-60 mt-8"
        />
        <Cross
          closeModel={closeModel}
          className="absolute right-[5px] top-[5px] p-1.5 sm:p-0 text-secondary"
        />
      </div>
      <Wrapper className="mb-4 max-w-sm mx-auto">
        <H2 className="font-normal md:font-semibold font-Montserrat text-secondary capitalize text-3xl mb-4">
          {t("login")}
        </H2>

        <AuthButton
          text={t("continue_with_facebook")}
          className={`flex items-center mb-4 px-4 py-3 font-medium rounded border font-Montserrat text-secondary border-gray-600 hover:border-gray-400 w-72`}
          onClick={() => handleFacebookLogin()}
        >
          <FontAwesomeIcon
            icon={faFacebook}
            className={`${
              lang === "ar" ? "ml-1" : "mr-2"
            } h-6 w-6 text-[#316FF6]`}
          />
        </AuthButton>

        <AuthButton
          text={t("continue_with_google")}
          className="flex items-center mb-4 px-4 py-3 font-medium font-Montserrat rounded border text-secondary border-gray-600 hover:border-gray-400 w-72 box-border "
          onClick={() => googleLogin()}
        >
          <Google className={`${lang === "ar" ? "ml-1" : "mr-2"} h-6 w-6 `} />
        </AuthButton>

        <AuthButton
          text={t("continue_with_email")}
          onClick={openEmailModalFunc}
          className="flex items-center mb-4 px-4 py-3 font-Montserrat font-medium rounded border text-secondary border-gray-600 hover:border-gray-400 w-72 box-border"
        >
          <Email
            className={`${
              lang === "ar" ? "ml-1" : "mr-2"
            } flex items-center justify-center text-primary h-6 w-6`}
          />
        </AuthButton>
        <p
          className="text-xl font-semibold font-Montserrat  text-primary text-center cursor-pointer mb-4"
          onClick={() => openModel()}
        >
          {t("dont_have_account")} {t("create_account")}
        </p>
        <TermsAndConditions className="mb-4" />
      </Wrapper>
    </Card>
  );
};

export default Login;
