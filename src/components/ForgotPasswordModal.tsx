import { useFormik } from "formik";
import { AnimatePresence, motion } from "framer-motion";
import { KeyRound, Mail, X } from "lucide-react";
import * as Yup from "yup";
import { useLazyForgetPasswordApiQuery } from "../redux/apiService/onBoardingApisService";

const ForgotPasswordModal = ({ handleClose, afterSuccess }: { handleClose: () => void; afterSuccess: any }) => {
  const [forgetPasswordApi, { isFetching }] = useLazyForgetPasswordApiQuery();

  const formik = useFormik({
    initialValues: {
      email: ""
    },
    validationSchema: Yup.object({
      email: Yup.string()
        .matches(
          /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
          "Invalid email address"
        )
        .strict(true)
        .trim("Space are not allowed")
        .required("Email is required")
    }),
    enableReinitialize: true,
    onSubmit: async (values) => {
      const { isSuccess } = await forgetPasswordApi({ email: values.email });
      if (isSuccess) {
        afterSuccess(values.email);
      }
    }
  });

  // Check if form is valid for submission
  const isFormValid = () => {
    return formik.values.email && !formik.errors.email && formik.touched.email;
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
                onClick={handleClose}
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
                  className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#10ac8b] to-[#094d88]"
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
                    <KeyRound size={40} className="text-white" />
                  </motion.div>
                </motion.div>

                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="mt-6 text-center text-3xl font-bold text-gray-900"
                >
                  Forgot Your Password?
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="mt-3 text-center text-gray-600"
                >
                  No worries! Enter your email address and we'll send you a reset link.
                </motion.p>
              </div>

              <form onSubmit={formik.handleSubmit} className="px-8 pb-8">
                {/* Email Input Field */}
                <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }} className="mb-6">
                  <div className="mb-3 flex items-center gap-2">
                    <Mail size={18} className="text-[#10ac8b]" />
                    <label className="text-sm font-semibold text-gray-700">Email Address</label>
                  </div>
                  <motion.div className="group relative" whileFocus={{ scale: 1.02 }} transition={{ duration: 0.2 }}>
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                      <Mail className="h-5 w-5 text-gray-400 transition-colors duration-200 group-focus-within:text-[#10ac8b]" />
                    </div>
                    <input
                      type="email"
                      name="email"
                      className="w-full rounded-xl border-2 border-gray-200 bg-gray-50/50 py-4 pl-12 pr-4 placeholder-gray-400 transition-all duration-200 focus:border-[#10ac8b] focus:bg-white focus:ring-4 focus:ring-[#10ac8b]/20"
                      placeholder="Enter your email address"
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      value={formik.values.email}
                    />
                  </motion.div>
                  {formik.touched.email && formik.errors.email ? (
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="mt-2 flex items-center gap-1 text-sm text-red-500"
                    >
                      <span className="h-1 w-1 rounded-full bg-red-500"></span>
                      {formik.errors.email}
                    </motion.div>
                  ) : null}
                </motion.div>

                {/* Submit Button */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
                  <motion.button
                    whileHover={{ scale: isFetching ? 1 : 1.02 }}
                    whileTap={{ scale: isFetching ? 1 : 0.98 }}
                    type="submit"
                    disabled={isFetching || !isFormValid()}
                    className="relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-[#10ac8b] to-[#094d88] px-6 py-4 font-semibold text-white shadow-lg shadow-[#10ac8b]/25 transition-all duration-300 hover:shadow-xl hover:shadow-[#10ac8b]/30 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:scale-100"
                  >
                    <AnimatePresence mode="wait">
                      {isFetching ? (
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
                          Sending Reset Link...
                        </motion.div>
                      ) : (
                        <motion.div
                          key="continue"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="flex items-center justify-center gap-2"
                        >
                          <span>Send Reset Link</span>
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

                {/* Security Notice */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                  className="mt-6 text-center"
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

                {/* Back to Login */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.9 }}
                  className="mt-4 text-center"
                >
                  <motion.button
                    type="button"
                    onClick={handleClose}
                    className="text-sm font-medium text-gray-600 transition-colors duration-200 hover:text-[#10ac8b]"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    ← Back to Login
                  </motion.button>
                </motion.div>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </AnimatePresence>
  );
};

export default ForgotPasswordModal;
