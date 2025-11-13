import { ShieldCheckIcon, X, Mail } from "lucide-react";
import { useEffect, useState } from "react";
import OtpInput from "react-otp-input";
import { motion, AnimatePresence } from "framer-motion";
import { useLazyResendOtpApiQuery } from "../redux/apiService/onBoardingApisService";
import { resendOtpType } from "../utils/type/type";
import { Button } from "./ui/button";

const OtpModal = ({
  userDetails,
  otpType,
  handleOtpAfterSubmit,
  setShowOtpModal
}: {
  otpType: resendOtpType;
  userDetails: { name?: string; email: string };
  handleOtpAfterSubmit: (otp: string) => void;
  setShowOtpModal: (show: boolean) => void;
}) => {
  const [otp, setOtp] = useState("");
  const [resendDisabled, setResendDisabled] = useState(false);
  const [timer, setTimer] = useState(30);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [handleResendOtp, { isLoading }] = useLazyResendOtpApiQuery();

  const otpHandle = (otp: string) => {
    const numericOtp = otp.replace(/[^0-9]/g, "");
    setOtp(numericOtp);
  };

  useEffect(() => {
    if (resendDisabled) {
      const interval = setInterval(() => {
        setTimer((prev) => {
          if (prev === 1) {
            clearInterval(interval);
            setResendDisabled(false);
            return 30;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [resendDisabled]);

  const handleResendClick = async () => {
    setResendDisabled(true);
    try {
      await handleResendOtp({
        email: userDetails.email,
        type: otpType
      });
    } catch (error) {
      // Handle error if needed
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      await handleOtpAfterSubmit(otp);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Check if form is valid for submission
  const isFormValid = () => {
    return otp.length === 6;
  };

  return (
    <AnimatePresence mode="wait">
      <div className="relative z-50" aria-labelledby="modal-title" role="dialog" aria-modal="true">
        {/* Animated Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 bg-gradient-to-br from-black/60 via-gray-900/70 to-black/60 backdrop-blur-sm"
          aria-hidden="true"
        />

        <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4 text-center sm:p-0">
            {/* Animated Modal Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 50 }}
              transition={{
                type: "spring",
                damping: 25,
                stiffness: 300,
                duration: 0.4
              }}
              className="relative transform overflow-hidden rounded-2xl bg-gradient-to-br from-white via-gray-50 to-white shadow-2xl ring-1 ring-black/5 transition-all sm:my-8 sm:w-full sm:max-w-lg"
            >
              {/* Close Button */}
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setShowOtpModal(false)}
                className="absolute right-4 top-4 z-10 rounded-full bg-gray-100 p-2 text-gray-400 transition-colors hover:bg-gray-200 hover:text-gray-600"
              >
                <X size={20} />
              </motion.button>

              {/* Header Section */}
              <div className="relative px-8 pb-6 pt-12">
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{
                    scale: 1,
                    rotate: 0,
                    y: [0, -8, 0],
                    boxShadow: [
                      "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
                      "0 20px 35px -5px rgba(16, 172, 139, 0.25), 0 8px 10px -2px rgba(16, 172, 139, 0.1)",
                      "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)"
                    ]
                  }}
                  transition={{
                    delay: 0.2,
                    type: "spring",
                    damping: 15,
                    y: {
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut"
                    },
                    boxShadow: {
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }
                  }}
                  className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-teal-500"
                >
                  <motion.div
                    animate={{
                      rotate: [0, 10, -10, 0],
                      scale: [1, 1.05, 1]
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    <ShieldCheckIcon size={40} className="text-white" />
                  </motion.div>
                </motion.div>

                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="mt-6 text-center text-3xl font-bold text-gray-900"
                >
                  Verify Your OTP
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="mt-3 text-center text-gray-600"
                >
                  We've sent a verification code to <span className="font-semibold text-gray-900">{userDetails.email}</span>
                </motion.p>
              </div>

              {/* OTP Input Section */}
              <div className="px-8 pb-6">
                <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }} className="mb-6">
                  <div className="mb-4 flex items-center justify-center gap-2">
                    <Mail size={18} className="text-emerald-500" />
                    <label className="text-sm font-semibold text-gray-700">Enter Verification Code</label>
                  </div>

                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && otp.length === 6) {
                        e.preventDefault();
                        handleSubmit();
                      }
                    }}
                  >
                    <OtpInput
                      value={otp}
                      onChange={(otp) => otpHandle(otp)}
                      numInputs={6}
                      inputType="number"
                      shouldAutoFocus={true}
                      renderInput={(props, index) => (
                        <motion.input
                          key={index}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.7 + index * 0.1 }}
                          {...props}
                          inputMode="numeric"
                          pattern="\d*"
                          autoFocus={index === 0}
                          style={{
                            MozAppearance: "textfield"
                          }}
                          placeholder=""
                          className="size-12 rounded-xl border-2 border-gray-200 text-center text-lg font-bold outline-0 transition-all duration-200 [appearance:textfield] hover:border-gray-300 focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100 sm:size-14 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                          onKeyDown={(e) => {
                            const isNumber = /^[0-9]$/.test(e.key);
                            const isAllowed =
                              isNumber || e.key === "Backspace" || e.key === "Tab" || e.key === "ArrowLeft" || e.key === "ArrowRight";
                            if (!isAllowed) {
                              e.preventDefault();
                            }
                          }}
                        />
                      )}
                      containerStyle={{
                        justifyContent: "space-between",
                        gap: "0.5rem"
                      }}
                    />
                  </motion.div>
                </motion.div>

                {/* Submit Button */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}>
                  <motion.button
                    whileHover={{ scale: isSubmitting || !isFormValid() ? 1 : 1.02 }}
                    whileTap={{ scale: isSubmitting || !isFormValid() ? 1 : 0.98 }}
                    onClick={handleSubmit}
                    disabled={isSubmitting || !isFormValid()}
                    type="button"
                    className="relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-emerald-400 to-teal-500 px-6 py-4 font-semibold text-white shadow-lg shadow-emerald-400/25 transition-all duration-300 hover:shadow-xl hover:shadow-emerald-400/30 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:scale-100"
                  >
                    <AnimatePresence mode="wait">
                      {isSubmitting ? (
                        <motion.div
                          key="loading"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="flex items-center justify-center gap-2"
                        >
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            className="h-5 w-5 rounded-full border-2 border-white border-t-transparent"
                          />
                          Verifying...
                        </motion.div>
                      ) : (
                        <motion.div
                          key="continue"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="flex items-center justify-center gap-2"
                        >
                          <span>Continue</span>
                          <motion.div animate={{ x: [0, 5, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}>
                            →
                          </motion.div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Hover effect overlay */}
                    <div className="absolute inset-0 translate-x-[-100%] bg-gradient-to-r from-white/0 via-white/20 to-white/0 transition-transform duration-700 hover:translate-x-[100%]" />
                  </motion.button>
                </motion.div>

                {/* Resend OTP */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.9 }}
                  className="mt-6 text-center"
                >
                  <motion.button
                    type="button"
                    whileHover={!resendDisabled ? { scale: 1.05 } : {}}
                    whileTap={!resendDisabled ? { scale: 0.95 } : {}}
                    onClick={!resendDisabled ? handleResendClick : undefined}
                    disabled={resendDisabled}
                    className={`font-medium transition-all duration-200 ${
                      resendDisabled ? "cursor-not-allowed text-gray-400" : "cursor-pointer text-emerald-600 hover:text-emerald-700"
                    }`}
                  >
                    {resendDisabled ? (
                      <span className="flex items-center justify-center gap-2">
                        <motion.div
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ duration: 1, repeat: Infinity }}
                          className="h-2 w-2 rounded-full bg-gray-400"
                        />
                        Resend OTP in {timer}s
                      </span>
                    ) : (
                      "Resend OTP"
                    )}
                  </motion.button>
                </motion.div>

                {/* Security Notice */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 1.0 }}
                  className="mt-4 text-center"
                >
                  <p className="flex items-center justify-center gap-2 text-xs text-gray-500">
                    <motion.div
                      className="h-2 w-2 rounded-full bg-green-500"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                    Your information is secure and encrypted
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </AnimatePresence>
  );
};

export default OtpModal;
