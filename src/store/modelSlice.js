import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  loginModelOpen: false,
  emailModelOpen: false,
  signupModelOpen: false,
  safetyModelOpen: false,
  verificationModelOpen: false,
  verifiedModelOpen: false,
  profileItemOpen: false,
  forgetPasswordModelOpen: false,
  resendPasswordModelOpen: false,
  resetPasswordFormModelOpen: false,
  passwordChangedModelOpen: false,
  isVerifyNumberModelOpen: false,
  isVerifiedNumberModelOpen: false,
  isResendOTPModelOpen: false,
  isOTPInputModelOpen: false,
};
const modelSlice = createSlice({
  name: "model",
  initialState,
  reducers: {
    openLoginModel: (state) => {
      state.loginModelOpen = true;
    },
    closeLoginModel: (state) => {
      state.loginModelOpen = false;
    },
    openEmailModel: (state) => {
      state.emailModelOpen = true;
    },
    closeEmailModel: (state) => {
      state.emailModelOpen = false;
    },
    openSignupModel: (state) => {
      state.signupModelOpen = true;
    },
    closeSignupModel: (state) => {
      state.signupModelOpen = false;
    },
    openForgetPasswordModel: (state) => {
      state.forgetPasswordModelOpen = true;
    },
    closeForgetPasswordModel: (state) => {
      state.forgetPasswordModelOpen = false;
    },
    openSafetyModel: (state) => {
      state.safetyModelOpen = true;
    },
    closeSafetyModel: (state) => {
      state.safetyModelOpen = false;
    },
    openVerificationModel: (state) => {
      state.verificationModelOpen = true;
    },
    closeVerificationModel: (state) => {
      state.verificationModelOpen = false;
    },
    openVerifiedModel: (state) => {
      state.verifiedModelOpen = true;
    },
    closeVerifiedModel: (state) => {
      state.verifiedModelOpen = false;
    },
    openResendPasswordModel: (state) => {
      state.resendPasswordModelOpen = true;
    },
    closeResendPasswordModel: (state) => {
      state.resendPasswordModelOpen = false;
    },
    openResendPasswordFormModel: (state) => {
      state.resetPasswordFormModelOpen = true;
    },
    closeResendPasswordFormModel: (state) => {
      state.resetPasswordFormModelOpen = false;
    },
    openPasswordChangedModel: (state) => {
      state.passwordChangedModelOpen = true;
    },
    closePasswordChangedModel: (state) => {
      state.passwordChangedModelOpen = false;
    },
    openVerifyNumberModel: (state) => {
      state.isVerifyNumberModelOpen = true;
    },
    closeVerifyNumberModel: (state) => {
      state.isVerifyNumberModelOpen = false;
    },
    openVerifiedNumberModel: (state) => {
      state.isVerifiedNumberModelOpen = true;
    },
    closeVerifiedNumberModel: (state) => {
      state.isVerifiedNumberModelOpen = false;
    },
    openResendOTPModel: (state) => {
      state.isResendOTPModelOpen = true;
    },
    closeResendOTPModel: (state) => {
      state.isResendOTPModelOpen = false;
    },
    openOTPInputModel: (state) => {
      state.isOTPInputModelOpen = true;
    },
    closeOTPInputModel: (state) => {
      state.isOTPInputModelOpen = false;
    },
  },
});
export const {
  openLoginModel,
  closeLoginModel,
  openEmailModel,
  closeEmailModel,
  openSignupModel,
  closeSignupModel,
  openForgetPasswordModel,
  closeForgetPasswordModel,
  openSafetyModel,
  closeSafetyModel,
  openVerificationModel,
  closeVerificationModel,
  openVerifiedModel,
  closeVerifiedModel,
  openResendPasswordModel,
  closeResendPasswordModel,
  openResendPasswordFormModel,
  closeResendPasswordFormModel,
  openPasswordChangedModel,
  closePasswordChangedModel,
  openVerifyNumberModel,
  closeVerifyNumberModel,
  openVerifiedNumberModel,
  closeVerifiedNumberModel,
  openResendOTPModel,
  closeResendOTPModel,
  openOTPInputModel,
  closeOTPInputModel,
} = modelSlice.actions;
export default modelSlice.reducer;