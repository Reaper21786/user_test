import { useFormik } from "formik";
import { GraduationCap as ExamIcon, MapPin, User } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Input from "../components/ui/Input";
import Select from "../components/ui/Select";
import { toasts } from "../utils/Toast";
import { GoalSettingValidationSchema } from "../utils/Validation/YupValidation";
import { useStateExamApiQuery, useTargetExamApiQuery } from "../redux/apiService/onBoardingApisService";
import { useLazyUserProfileSubmitQuery } from "../redux/apiService/userProfileApisService";
import { setUserStatus } from "../redux/Slices/userPersist";
import { useDispatch } from "react-redux";

export function GoalSettingPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [profileSubmitApi] = useLazyUserProfileSubmitQuery({});
  const { data: examData } = useTargetExamApiQuery({});
  const { data: stateData } = useStateExamApiQuery({});

  const formik = useFormik({
    initialValues: {
      dob: "",
      gender: "",
      birthPlace: "",
      streetAddress: "",
      city: "",
      stateId: "",
      postalCode: "",
      country: "India",
      targetExamId: "",
      examYear: "",
      hasAttempts: "no",
      previousAttempts: [{ exam: "", year: "" }]
    },
    enableReinitialize: true,
    validationSchema: GoalSettingValidationSchema,
    onSubmit: async (values) => {
      const { isSuccess } = await profileSubmitApi({ data: values });
      if (isSuccess) {
        dispatch(setUserStatus("INCOMPLETE"));
        // localStorage.setItem("goalData", JSON.stringify(values));
        navigate("/test");
      }
    }
  });
  const addAttempt = () => {
    const {
      values: { previousAttempts },
      setFieldValue
    } = formik;
    if (previousAttempts && previousAttempts.length < 3) {
      const UpdatedAttempts = [
        ...previousAttempts,
        {
          exam: "",
          year: ""
        }
      ];
      setFieldValue("previousAttempts", UpdatedAttempts);
    } else {
      toasts.warn("You can add only 3 attempts");
    }
  };

  const removeAttempt = (index: number) => {
    const {
      values: { previousAttempts },
      setFieldValue
    } = formik;
    if (previousAttempts.length > 1) {
      const UpdatedAttempts = previousAttempts.filter((_, i) => i !== index);
      setFieldValue("previousAttempts", UpdatedAttempts);
    } else {
      toasts.warn("Please select No for previous attempts");
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="hidden w-1/4 bg-brand-primary p-8 text-white lg:block">
        <div className="mb-10 flex items-center gap-3 text-xl font-semibold">
          <img src="/Logo.png" alt="Edgeup Logo" className="h-12 object-contain" />
        </div>
        <div className="mt-20">
          <h2 className="mb-4 text-3xl font-bold">Let's Set Your Goals</h2>
          <p className="text-lg opacity-90">
            Help us understand your aspirations better. We'll create a personalized learning path tailored to your specific exam preparation
            needs.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8">
        <div className="mx-auto max-w-3xl">
          <div className="mb-8">
            <div className="mb-4 h-2 rounded-full bg-brand-light">
              <div className="h-full rounded-full bg-brand-primary transition-all duration-300" style={{ width: `${(1 / 3) * 100}%` }} />
            </div>
            <h2 className="mb-2 text-2xl font-bold">Goal Setting Profile</h2>
            <p className="text-gray-600">Tell us about your exam preparation journey</p>
          </div>

          <form onSubmit={formik.handleSubmit} className="space-y-6">
            {/* Personal Information */}
            <div className="rounded-xl bg-white p-6 shadow-sm">
              <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-brand-primary">
                <User className="h-5 w-5" />
                Personal Details
              </h3>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <Input
                    label="Date of Birth"
                    name="dob"
                    type="date"
                    formik={formik}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.dob}
                    error={formik.errors.dob}
                  />
                </div>
                <div>
                  <Select
                    label="Gender"
                    name="gender"
                    formik={formik}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.gender}
                    options={[
                      { value: "", label: "Select Gender", disabled: true },
                      { value: "male", label: "Male", disabled: false },
                      { value: "female", label: "Female", disabled: false },
                      { value: "other", label: "Other", disabled: false }
                    ]}
                  />
                </div>
              </div>
              <div className="mt-4">
                <Input
                  label="Place of Birth"
                  name="birthPlace"
                  type="text"
                  placeholder="Enter your place of birth"
                  formik={formik}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.birthPlace}
                  error={formik.errors.birthPlace}
                />
              </div>
            </div>

            {/* Location Information */}
            <div className="rounded-xl bg-white p-6 shadow-sm">
              <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-brand-primary">
                <MapPin className="h-5 w-5" />
                Current Location
              </h3>
              <div className="space-y-4">
                <div>
                  <Input
                    label="Street Address"
                    name="streetAddress"
                    type="text"
                    placeholder="Enter your street address"
                    formik={formik}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.streetAddress}
                    error={formik.errors.streetAddress}
                  />
                </div>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div>
                    <Input
                      label="City"
                      name="city"
                      type="text"
                      placeholder="Enter city"
                      formik={formik}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      value={formik.values.city}
                      error={formik.errors.city}
                    />
                  </div>
                  <div>
                    <Select
                      label="state"
                      name="stateId"
                      formik={formik}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      value={formik.values.stateId}
                      options={stateData}
                    />
                  </div>
                  <div>
                    <Input
                      label="Postal Code"
                      name="postalCode"
                      type="text"
                      placeholder="Enter postal code"
                      pattern="[0-9]{6}"
                      formik={formik}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      value={formik.values.postalCode}
                      error={formik.errors.postalCode}
                    />
                  </div>
                  <div>
                    <Input label="Country" name="country" type="text" value="India" readOnly className="bg-gray-50" />
                  </div>
                </div>
              </div>
            </div>

            {/* Exam Details */}
            <div className="rounded-xl bg-white p-6 shadow-sm">
              <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-brand-primary">
                <ExamIcon className="h-5 w-5" />
                Exam Goals
              </h3>
              <div className="space-y-4">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div>
                    <Select
                      label="Target Exam"
                      name="targetExamId"
                      formik={formik}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      value={formik.values.targetExamId}
                      options={examData ? examData : []}
                    />
                  </div>

                  <div>
                    <Select
                      label="Target Year"
                      name="examYear"
                      formik={formik}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      value={formik.values.examYear}
                      options={(() => {
                        const currentYear = new Date().getFullYear();
                        const years = Array.from({ length: 6 }, (_, i) => currentYear + i);
                        return [
                          { value: "", label: "Select Year", disabled: true },
                          ...years.map((year) => ({
                            value: year.toString(),
                            label: year.toString(),
                            disabled: false
                          }))
                        ];
                      })()}
                    />
                  </div>
                </div>

                <div>
                  <Select
                    label="Previous Attempts?"
                    name="hasAttempts"
                    formik={formik}
                    value={formik.values.hasAttempts}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    options={[
                      { value: "yes", label: "Yes", disabled: false },
                      { value: "no", label: "No", disabled: false }
                    ]}
                  />
                </div>

                {formik?.values?.hasAttempts === "yes" && (
                  <div className="space-y-4">
                    {formik?.values?.previousAttempts.map((_, index) => (
                      <div key={index} className="grid grid-cols-1 items-start gap-4 rounded-lg bg-gray-50 p-4 md:grid-cols-3">
                        <div>
                          <Select
                            label="Previous Exam"
                            name={`previousAttempts[${index}].exam`}
                            formik={formik}
                            value={formik?.values?.previousAttempts[index]?.exam}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            error={(formik.errors?.previousAttempts?.[index] as any)?.exam}
                            options={examData ? examData : []}
                          />
                        </div>
                        <div>
                          <Select
                            label="Attempt Year"
                            name={`previousAttempts[${index}].year`}
                            formik={formik}
                            value={formik?.values?.previousAttempts[index]?.year}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            error={(formik.errors?.previousAttempts?.[index] as any)?.year}
                            options={(() => {
                              const currentYear = new Date().getFullYear();
                              const years = Array.from({ length: 11 }, (_, i) => currentYear - i);
                              return [
                                { value: "", label: "Select Year", disabled: true },
                                ...years.map((year) => ({
                                  value: year.toString(),
                                  label: year.toString(),
                                  disabled: false
                                }))
                              ];
                            })()}
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() => removeAttempt(index)}
                          className="mt-6 rounded-lg bg-brand-accent px-4 py-2 text-white transition-colors hover:bg-brand-dark"
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={addAttempt}
                      className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-secondary px-4 py-2 text-white transition-colors hover:bg-brand-accent"
                    >
                      <span>Add Another Attempt</span>
                    </button>
                  </div>
                )}
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-gradient-to-r from-brand-primary to-brand-secondary px-4 py-3 text-white transition-all duration-300 hover:from-brand-secondary hover:to-brand-accent"
            >
              Continue to Assessment
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
