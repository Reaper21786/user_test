import { useFormik } from "formik";
import { motion } from "framer-motion";
import { Brain, Eye, EyeOff, GraduationCap, Lock, Mail, Target, Users } from "lucide-react";
import { Suspense, useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import ForgotPasswordModal from "../components/ForgotPasswordModal";
import OtpModal from "../components/OtpModal";
import ResetPasswordModal from "../components/ResetPasswordModal";
import SplineBackground from "../components/SplineBackground";
import Input from "../components/ui/Input";
import { setUserLogin, setUserStatus } from "../redux/Slices/userPersist";
import { useLazyLoginApiPostQuery, useLazyOtpVerifyApiQuery, useLazySignupApiPostQuery } from "../redux/apiService/onBoardingApisService";
import { useAppSelector } from "../redux/hooks";
import { LoginValidationSchema, RegisterValidationSchema } from "../utils/Validation/YupValidation";

function LoadingBackground() {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#094d88] to-[#10ac8b]">
      <motion.div
        className="h-12 w-12 rounded-full border-b-2 border-white"
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
      />
    </div>
  );
}

export function LoginPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const isLoggedIn = useAppSelector((state) => state?.userPersist?.userLogin);
  const userStatus = useAppSelector((state) => state?.userPersist?.userStatus);
  const [isLogin, setIsLogin] = useState(true);
  const [role, setRole] = useState<"student" | "admin">("student");
  const [otpType, setOtpType] = useState<"SignIn" | "SignUp" | "ForgotPassword">("SignIn");
  const [userDetails, setUserDetails] = useState<{ name?: string; email: string }>({ name: "", email: "" });
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [resetPasswordModal, setResetPasswordModal] = useState(false);
  const [userLogin, { isFetching }] = useLazyLoginApiPostQuery();
  const [userSignup, { isFetching: isFetchingSignup }] = useLazySignupApiPostQuery();
  const [handleOtpVerifyApi] = useLazyOtpVerifyApiQuery();

  useEffect(() => {
    if (isLoggedIn && location.pathname === "/login") {
      if (userStatus === "PENDING") {
        navigate("/goals");
      }
      if (userStatus === "INCOMPLETE") {
        navigate("/test");
      }
      if (userStatus === "COMPLETED") {
        navigate("/dashboard");
      }
    }
  }, [isLoggedIn, userStatus]);

  const formik = useFormik({
    initialValues: {
      email: "",
      password: ""
    },
    validationSchema: LoginValidationSchema,
    onSubmit: async (values) => {
      const { email, password } = values;
      const { isSuccess } = await userLogin({ email, password });
      if (isSuccess) {
        setOtpType("SignIn");
        setUserDetails({ email });
        setShowOtpModal(true);
      }
    }
  });

  const signupformik = useFormik({
    initialValues: {
      name: "",
      emailAddress: "",
      passwordsignup: "",
      confirmPassword: ""
    },
    validationSchema: RegisterValidationSchema,
    onSubmit: async (values) => {
      const { name, emailAddress: email, passwordsignup: password } = values;
      const { isSuccess } = await userSignup({ name, email, password });
      if (isSuccess) {
        setOtpType("SignUp");
        setUserDetails({ name, email });
        setShowOtpModal(true);
      }
    }
  });

  const handleOtpAfterSubmit = async (otp: string) => {
    try {
      const { data, isSuccess } = await handleOtpVerifyApi({
        type: otpType,
        email: userDetails.email,
        otp
      });
      if (isSuccess && otpType !== "ForgotPassword") {
        localStorage.setItem("authorizationToken", data?.data?.token);
        dispatch(setUserLogin(true));
        dispatch(setUserStatus(data?.data?.status));
        setIsLogin(true);
        if (data?.data?.status === "PENDING") {
          navigate("/goals");
        }
        if (data?.data?.status === "INCOMPLETE") {
          navigate("/test");
        }
        if (data?.data?.status === "COMPLETED") {
          navigate("/dashboard");
        }
        setShowOtpModal(false);
      }
      if (isSuccess && otpType === "ForgotPassword") {
        setResetPasswordModal(true);
        setShowOtpModal(false);
      }
    } catch (error) {
      console.log("error", error);
    }
  };

  return (
    <div className="relative flex min-h-screen overflow-hidden bg-gray-900">
      {/* Spline Background */}
      <div className="absolute inset-0 z-0">
        <Suspense fallback={<LoadingBackground />}>
          <SplineBackground />
        </Suspense>
      </div>

      {/* Left side - Promo */}
      <div className="relative z-10 hidden flex-col justify-between p-12 text-white lg:flex lg:flex-1">
        <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, ease: "easeOut" }}>
          <div className="flex items-center gap-3 text-xl font-semibold">
            <img src="/Logo.png" alt="Edgeup Logo" className="h-12 object-contain" />
          </div>
          <motion.div
            className="mt-20"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="mb-6 text-4xl font-bold">Welcome to Your Learning Journey</h2>
            <p className="text-lg opacity-90">
              Personalized learning paths, AI-powered insights, and comprehensive study materials to help you achieve your goals.
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          className="space-y-6"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {[
            { icon: Brain, title: "AI-Powered Learning", desc: "Personalized study plans based on your learning style" },
            { icon: Target, title: "Track Progress", desc: "Monitor your performance with detailed analytics" },
            { icon: Users, title: "Expert Mentorship", desc: "Get guidance from experienced mentors" }
          ].map((item, index) => (
            <motion.div
              key={item.title}
              className="flex items-center gap-4"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
              whileHover={{ x: 10, transition: { duration: 0.2 } }}
            >
              <motion.div
                className="flex h-12 w-12 items-center justify-center rounded-lg bg-brand-primary/20"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ duration: 0.2 }}
              >
                <item.icon className="h-6 w-6" />
              </motion.div>
              <div>
                <h3 className="font-semibold">{item.title}</h3>
                <p className="opacity-80">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Right side - Login/Signup Form */}
      <div className="relative z-10 flex flex-1 items-center justify-end p-8 pr-24">
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="w-full max-w-md"
        >
          <div className="rounded-3xl border border-white/20 bg-white/95 p-10 shadow-2xl backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mb-10 text-center"
            >
              <h2 className="mb-3 bg-gradient-to-r from-[#094d88] to-[#10ac8b] bg-clip-text text-3xl font-bold text-transparent">
                {isLogin ? "Welcome Back" : "Create Account"}
              </h2>
              <p className="text-sm text-gray-600">
                {isLogin ? "Sign in to continue your learning journey" : "Join us to start your learning journey"}
              </p>
            </motion.div>

            {isLogin ? (
              <motion.form
                onSubmit={formik.handleSubmit}
                className="space-y-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                {/* Role Selection */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.4 }}>
                  <label className="mb-2 block text-sm font-medium text-gray-700">Login As</label>
                  <div className="grid grid-cols-1 gap-4">
                    <motion.button
                      type="button"
                      onClick={() => setRole("student")}
                      className={`group relative overflow-hidden rounded-2xl border-2 p-5 transition-all duration-300 hover:shadow-lg ${
                        role === "student"
                          ? "border-[#094d88] bg-gradient-to-r from-[#094d88]/5 to-[#10ac8b]/5"
                          : "border-gray-200 hover:border-[#10ac8b]"
                      }`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="flex items-center gap-4">
                        <motion.div
                          className={`flex h-12 w-12 items-center justify-center rounded-xl shadow-lg ${
                            role === "student" ? "bg-gradient-to-r from-[#094d88] to-[#10ac8b] text-white" : "bg-gray-100 text-gray-600"
                          }`}
                          whileHover={{ rotate: 5 }}
                          transition={{ duration: 0.2 }}
                        >
                          <GraduationCap className="h-6 w-6" />
                        </motion.div>
                        <div className="text-left">
                          <div className="font-semibold text-gray-900">Student</div>
                          <div className="text-sm text-gray-600">For learners</div>
                        </div>
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-r from-[#094d88]/5 to-[#10ac8b]/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    </motion.button>
                  </div>
                </motion.div>

                {/* Email Field */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.5 }}>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">Email Address</label>
                  <motion.div className="group relative" whileFocus={{ scale: 1.02 }} transition={{ duration: 0.2 }}>
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                      <Mail className="h-5 w-5 text-gray-400 transition-colors duration-200 group-focus-within:text-[#094d88]" />
                    </div>
                    <input
                      type="email"
                      name="email"
                      className="w-full rounded-xl border border-gray-200 bg-gray-50/50 py-4 pl-12 pr-4 placeholder-gray-400 transition-all duration-200 focus:border-[#094d88] focus:bg-white focus:ring-2 focus:ring-[#094d88]/20"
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

                {/* Password Field */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.6 }}>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">Password</label>
                  <motion.div className="group relative" whileFocus={{ scale: 1.02 }} transition={{ duration: 0.2 }}>
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                      <Lock className="h-5 w-5 text-gray-400 transition-colors duration-200 group-focus-within:text-[#094d88]" />
                    </div>
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      className="w-full rounded-xl border border-gray-200 bg-gray-50/50 py-4 pl-12 pr-12 placeholder-gray-400 transition-all duration-200 focus:border-[#094d88] focus:bg-white focus:ring-2 focus:ring-[#094d88]/20"
                      placeholder="Enter your password"
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      value={formik.values.password}
                    />
                    <motion.button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition-colors duration-200 hover:text-gray-600"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </motion.button>
                  </motion.div>
                  {formik.touched.password && formik.errors.password ? (
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="mt-2 flex items-center gap-1 text-sm text-red-500"
                    >
                      <span className="h-1 w-1 rounded-full bg-red-500"></span>
                      {formik.errors.password}
                    </motion.div>
                  ) : null}
                </motion.div>

                <motion.a
                  className="mt-5 cursor-pointer text-sm transition-colors duration-200 hover:text-[#094d88] hover:underline"
                  onClick={() => setShowForgotPassword(true)}
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  Forgot password?
                </motion.a>

                {/* Submit Button */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.7 }}>
                  <motion.button
                    type="submit"
                    className="relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-[#094d88] to-[#10ac8b] px-6 py-4 font-semibold text-white shadow-lg shadow-[#094d88]/25 transition-all duration-300 hover:shadow-xl hover:shadow-[#094d88]/30 disabled:cursor-not-allowed disabled:opacity-70"
                    disabled={isFetching}
                    whileHover={{ scale: isFetching ? 1 : 1.02 }}
                    whileTap={{ scale: isFetching ? 1 : 0.98 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="flex items-center justify-center gap-3">
                      {isFetching ? (
                        <>
                          <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}>
                            <svg className="h-5 w-5" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
                            </svg>
                          </motion.div>
                          <span>Signing In...</span>
                        </>
                      ) : (
                        <>
                          <span>Sign In</span>
                          <motion.div animate={{ x: [0, 5, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}>
                            →
                          </motion.div>
                        </>
                      )}
                    </div>
                    <div className="absolute inset-0 translate-x-[-100%] bg-gradient-to-r from-white/0 via-white/20 to-white/0 transition-transform duration-700 hover:translate-x-[100%]" />
                  </motion.button>
                </motion.div>
              </motion.form>
            ) : (
              <motion.form
                onSubmit={signupformik.handleSubmit}
                className="space-y-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                {/* Name Field */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.4 }}>
                  <Input
                    label="Full Name"
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    formik={signupformik}
                    onChange={signupformik.handleChange}
                    onBlur={signupformik.handleBlur}
                    value={signupformik.values.name}
                    error={signupformik.errors.name}
                  />
                </motion.div>

                {/* Email Field */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.5 }}>
                  <Input
                    label="Email Address"
                    type="email"
                    name="emailAddress"
                    placeholder="Enter your email"
                    formik={signupformik}
                    onChange={signupformik.handleChange}
                    onBlur={signupformik.handleBlur}
                    value={signupformik.values.emailAddress}
                    error={signupformik.errors.emailAddress}
                  />
                </motion.div>

                {/* Password Field */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.6 }}>
                  <Input
                    label="Password"
                    type="password"
                    name="passwordsignup"
                    placeholder="Enter your password"
                    formik={signupformik}
                    onChange={signupformik.handleChange}
                    onBlur={signupformik.handleBlur}
                    value={signupformik.values.passwordsignup}
                    error={signupformik.errors.passwordsignup}
                  />
                </motion.div>

                {/* Confirm Password Field */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.7 }}>
                  <Input
                    label="Confirm Password"
                    type="password"
                    name="confirmPassword"
                    placeholder="Confirm your password"
                    formik={signupformik}
                    onChange={signupformik.handleChange}
                    onBlur={signupformik.handleBlur}
                    value={signupformik.values.confirmPassword}
                    error={signupformik.errors.confirmPassword}
                  />
                </motion.div>

                {/* Submit Button */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.8 }}>
                  <motion.button
                    type="submit"
                    className="relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-[#094d88] to-[#10ac8b] px-6 py-4 font-semibold text-white shadow-lg shadow-[#094d88]/25 transition-all duration-300 hover:shadow-xl hover:shadow-[#094d88]/30 disabled:cursor-not-allowed disabled:opacity-70"
                    disabled={isFetchingSignup}
                    whileHover={{ scale: isFetchingSignup ? 1 : 1.02 }}
                    whileTap={{ scale: isFetchingSignup ? 1 : 0.98 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="flex items-center justify-center gap-3">
                      {isFetchingSignup ? (
                        <>
                          <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}>
                            <svg className="h-5 w-5" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
                            </svg>
                          </motion.div>
                          <span>Creating Account...</span>
                        </>
                      ) : (
                        <>
                          <span>Create Account</span>
                          <motion.div animate={{ x: [0, 5, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}>
                            →
                          </motion.div>
                        </>
                      )}
                    </div>
                    <div className="absolute inset-0 translate-x-[-100%] bg-gradient-to-r from-white/0 via-white/20 to-white/0 transition-transform duration-700 hover:translate-x-[100%]" />
                  </motion.button>
                </motion.div>
              </motion.form>
            )}

            {/* Security Notice */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="mt-8 text-center"
            >
              <p className="flex items-center justify-center gap-2 text-xs text-gray-500">
                <motion.div
                  className="h-2 w-2 rounded-full bg-green-500"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                Secure connection with end-to-end encryption
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Modals */}
      {showOtpModal && (
        <OtpModal
          userDetails={userDetails}
          otpType={otpType}
          handleOtpAfterSubmit={handleOtpAfterSubmit}
          setShowOtpModal={setShowOtpModal}
        />
      )}
      {showForgotPassword && (
        <ForgotPasswordModal
          handleClose={() => setShowForgotPassword(false)}
          afterSuccess={(email: string) => {
            setOtpType("ForgotPassword");
            setShowOtpModal(true);
            setUserDetails({ email });
            setShowForgotPassword(false);
          }}
        />
      )}
      {resetPasswordModal && <ResetPasswordModal userDetails={userDetails} handleClose={() => setResetPasswordModal(false)} />}
    </div>
  );
}
