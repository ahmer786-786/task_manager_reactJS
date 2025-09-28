export const authValidation = (formData) => {
  // Password complexity: at least 8 chars, includes upper, lower, number
  let passPattern = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}$/;
  // Simple email regex for format check
  let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // for storing error if any
  const errors = {};

  // check not any field in empty
  if ("name" in formData && formData.name == "") {
    errors.nameErr = "Please Enter the name";
  }
  if ("email" in formData && formData.email == "") {
    errors.emailErr = "Please Enter the email";
  }
  if ("password" in formData && formData.password == "") {
    errors.passwordErr = "Please Enter the  pasaword";
  }
  if ("oldPassword" in formData && formData.oldPassword == "") {
    errors.oldPasswordErr = "Please Enter the old password";
  }
  if ("newPassword" in formData && formData.newPassword == "") {
    errors.newPasswordErr = "Please Enter the new password";
  }
  if ("confirmPassword" in formData && formData.confirmPassword == "") {
    errors.confirmPasswordErr = "Please Enter the confirm password";
  }

  // matching the pattern for email and password
  if (
    "password" in formData &&
    formData.password !== "" &&
    !passPattern.test(formData.password)
  ) {
    errors.passwordErr =
      "Password must be at least 8 chars, includes upper, lower, number";
  }
  if (
    "oldPassword" in formData &&
    formData.oldPassword !== "" &&
    !passPattern.test(formData.oldPassword)
  ) {
    errors.oldPasswordErr =
      "Password must be at least 8 chars, includes upper, lower, number";
  }
  if (
    "newPassword" in formData &&
    formData.newPassword !== "" &&
    !passPattern.test(formData.newPassword)
  ) {
    errors.newPassworddErr =
      "Password must be at least 8 chars, includes upper, lower, number";
  }
  if (
    "confirmPassword" in formData &&
    formData.confirmPassword !== "" &&
    !passPattern.test(formData.confirmPassword)
  ) {
    errors.confirmPasswordErr =
      "Password must be at least 8 chars, includes upper, lower, number";
  }
  if (
    "email" in formData &&
    formData.email !== "" &&
    !emailPattern.test(formData.email)
  ) {
    errors.emailErr = "Enter the valid email";
  }

  // for check the form data length
  if (
    "name" in formData &&
    formData.name !== "" &&
    formData.name.trim().length < 3
  ) {
    errors.nameErr = "Please Enter the valid name";
  }

  // for checking new and comfirm passwords are okay

  if (
    "newPassword" in formData &&
    "confirmPassword" in formData &&
    formData.newPassword !== formData.confirmPassword
  ) {
    errors.compareErr = "Password do not match";
  }

  return errors;
};
