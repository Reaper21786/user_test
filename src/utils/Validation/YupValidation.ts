import * as Yup from "yup";
import { DISPOSABLE_EMAIL_DOMAINS } from "../Constants";

export const LoginValidationSchema = Yup.object({
  email: Yup.string()
    .matches(
      // eslint-disable-next-line
      /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
      "Invalid email address"
    )
    .strict(true)
    .trim("Space are not allowed")
    .required("Email is required"),
  password: Yup.string().required("Password is required.")
});

export const RegisterValidationSchema = Yup.object({
  name: Yup.string()
    .min(3, "Minimum 3 characters allowed")
    .max(15, "Maximum 15 characters allowed")
    .matches(/^[a-zA-Z]+(?: [a-zA-Z]+)*$/, "Only alphabets and single spaces allowed (no leading/trailing/multiple spaces)")
    .test("no-leading-trailing-space", "Leading or trailing spaces are not allowed", (value) => value === value?.trim())
    .required("Name is required"),

  emailAddress: Yup.string()
    .matches(
      /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\"[^\"]+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
      "Invalid email address"
    )
    .strict(true)
    .required("Email is required")
    .test("is-disposable", "Please use a valid email address", function (value) {
      if (!value) return true;
      const domain = value.split("@")[1];
      return !DISPOSABLE_EMAIL_DOMAINS.includes(domain);
    }),

  passwordsignup: Yup.string()
    .required("Password is required.")
    .min(6, "Password is too short - should be 6 characters minimum.")
    .max(15, "Password is too long - should not be 15 characters long.")
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$%^&!+*=])[A-Za-z\d@$%^&+*=]+$/,
      "Password must contain at least one lowercase letter, one uppercase letter, one number, and one special character(@$%^&+*=)"
    ),
  confirmPassword: Yup.string()
    .required("Confirm password is required")
    .strict(true)
    .trim("Space are not allowed")
    .matches(/^\S*$/, "Space are not allowed in Confirm password")
    .oneOf([Yup.ref("passwordsignup")], "Both password need to be the same")
});
export const ForgetPasswordValidation = Yup.object({
  newPassword: Yup.string()
    .required("Password is required.")
    .matches(
      /^(?=.*\d)(?=.*[@#$%^&!])(?=.*[A-Z])(?=.*[a-z])[A-Za-z\d@#$%^&!]{8,15}$/,
      "Password must contain 1 numeric, 1 special character, 1 uppercase, 1 lowercase, and be 8-15 characters long."
    )
    .test("passwords-match", "New password must not be the same as the current Password", function (value) {
      return value !== this.parent.oldPassword;
    }),
  confirmPassword: Yup.string()
    .required("Confirm password is required")
    .strict(true)
    .trim("Space are not allowed")
    .matches(/^\S*$/, "Space are not allowed in Confirm password")
    .oneOf([Yup.ref("newPassword")], "Both password need to be the same")
});
export const otpValiation = Yup.object({
  otp: Yup.string()
    .matches(/^[0-9]+$/, "Verification Otp must contain only digits")
    .min(6, "Verification Otp must be 6 characters minimum.")
    .max(6, "Verification Otp must be 6 characters maximum.")
    .required("Verification Otp is required")
});
export const GoalSettingValidationSchema = Yup.object().shape({
  // dob: Yup.date().required("Date of Birth is required").max(new Date(), "Date of Birth cannot be in the future"),
  dob: Yup.date()
    .required("Date of Birth is required")
    .min(new Date("1970-01-01"), "Please enter a valid date of birth")
    .max(new Date(Date.now() - 24 * 60 * 60 * 1000), "Date of Birth cannot be today or in the future"),

  gender: Yup.string()
    .matches(/^\S.*\S$/, "Spaces are not allowed at start and end")
    .required("Gender is required"),
  birthPlace: Yup.string()
    .matches(/^\S.*\S$/, "Spaces are not allowed at start and end")
    .required("Place of Birth is required"),
  streetAddress: Yup.string()
    .matches(/^\S.*\S$/, "Spaces are not allowed at start and end")
    .required("Street Address is required"),
  city: Yup.string()
    .matches(/^[A-Za-z\s]+$/, "City should only contain letters and spaces")
    .matches(/[A-Za-z]{3,}/, "City must contain at least 3 letters")
    .matches(/^\S.*\S$/, "Spaces are not allowed at start and end")
    .required("City is required"),
  stateId: Yup.string()
    .matches(/^\S.*\S$/, "Spaces are not allowed at start and end")
    .required("State is required"),
  postalCode: Yup.string()
    .matches(/^[0-9]{6}$/, "Postal code must be a 6-digit number")
    .matches(/^\S.*\S$/, "Spaces are not allowed at start and end")
    .required("Postal code is required"),
  country: Yup.string()
    .matches(/^\S.*\S$/, "Spaces are not allowed at start and end")
    .required("Country is required"),
  targetExamId: Yup.string()
    .matches(/^\S.*\S$/, "Spaces are not allowed at start and end")
    .required("Target Exam is required"),
  examYear: Yup.string()
    .matches(/^\S.*\S$/, "Spaces are not allowed at start and end")
    .required("Target Year is required"),
  hasAttempts: Yup.string()
    .matches(/^\S.*\S$/, "Spaces are not allowed at start and end")
    .required("This field is required"),
  previousAttempts: Yup.array().when("hasAttempts", {
    is: "yes",
    then: (schema) =>
      schema
        .of(
          Yup.object().shape({
            exam: Yup.string()
              .matches(/^\S.*\S$/, "Spaces are not allowed at start and end")
              .required("Previous Exam is required"),
            year: Yup.string()
              .matches(/^\S.*\S$/, "Spaces are not allowed at start and end")
              .required("Attempt Year is required")
          })
        )
        .min(1, "At least one previous attempt is required"),
    otherwise: (schema) => schema.notRequired()
  })
});
