type reportSubLinks = {
  id: string;
  text: string;
  link: string;
};
export type PrivateRoutesType = {
  id: string;
  text: string;
  link: string;
  module?: string;
  reporSubLinks?: reportSubLinks[];
};

export type ToastOption = "toastOn" | "toastOnError";

export type resendOtpType = "SignIn" | "SignUp" | "ForgotPassword";
