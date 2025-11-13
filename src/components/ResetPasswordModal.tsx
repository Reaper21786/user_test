import { useFormik } from "formik";
import { Eye, EyeOff, LockIcon, X } from "lucide-react";
import { useState } from "react";
import { ForgetPasswordValidation } from "../utils/Validation/YupValidation";
import Input from "./ui/Input";
import { useLazySetPasswordApiQuery } from "../redux/apiService/onBoardingApisService";

const ResetPasswordModal = ({ userDetails, handleClose }: { userDetails: any; handleClose: any }) => {
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmNewPassword, setConfirmShowNewPassword] = useState(false);
  const [setPassword] = useLazySetPasswordApiQuery();

  const formik = useFormik({
    initialValues: {
      email: userDetails?.email || "",
      newPassword: "",
      confirmPassword: ""
    },
    validationSchema: ForgetPasswordValidation,
    enableReinitialize: true,
    onSubmit: async (values) => {
      const { isSuccess } = await setPassword({ email: values.email, newPassword: values.newPassword });
      if (isSuccess) {
        handleClose();
      }
    }
  });
  return (
    <div className="relative z-10" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      <div className="fixed inset-0 bg-gray-500/75 transition-opacity" aria-hidden="true"></div>
      <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
        <div className="flex min-h-full items-end justify-center p-4 text-center items-center sm:p-0">
          <form
            onSubmit={formik.handleSubmit}
            className="relative transform py-10 overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg"
          >
            <X className="absolute top-5 cursor-pointer right-5" onClick={handleClose} />
            <div className="flex justify-center">
              <LockIcon size={80} color="#10ac8b" />
            </div>
            <h2 className="text-center text-2xl mt-2">Reset Your Password</h2>
            <p className="text-center my-2 text-gray-500">Enter your new password to reset it.</p>
            <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
              <div className="mb-3">
                <Input
                  className="pe-12"
                  label="New password"
                  type={!showNewPassword ? "password" : "text"}
                  name="newPassword"
                  formik={formik}
                  onChange={formik.handleChange}
                  value={formik.values.newPassword}
                  onBlur={formik.handleBlur}
                  error={formik.errors.newPassword}
                  placeholder="Enter your new password"
                >
                  <button
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    type="button"
                    className="absolute top-1/2 -translate-y-[50%] right-4"
                  >
                    {showNewPassword ? <Eye /> : <EyeOff />}
                  </button>
                </Input>
              </div>
              <div className="mb-3">
                <Input
                  className="pe-12"
                  label="Confirm new password"
                  type={!showConfirmNewPassword ? "password" : "text"}
                  name="confirmPassword"
                  formik={formik}
                  onChange={formik.handleChange}
                  value={formik.values.confirmPassword}
                  onBlur={formik.handleBlur}
                  error={formik.errors.confirmPassword}
                  placeholder="Enter your new password"
                >
                  <button
                    onClick={() => setConfirmShowNewPassword(!showConfirmNewPassword)}
                    type="button"
                    className="absolute top-1/2 -translate-y-[50%] right-4"
                  >
                    {showConfirmNewPassword ? <Eye /> : <EyeOff />}
                  </button>
                </Input>
              </div>
            </div>
            <div className="bg-gray-50 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6">
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-[#094d88] to-[#10ac8b] text-white py-2 px-4 rounded-lg hover:from-[#10ac8b] hover:to-[#0a7d64] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Continue
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ResetPasswordModal;
