import * as yup from "yup"
export const  userSchema = yup.object({
    name: yup
    .string()
    .required('Name field is required'),
    email: yup.string()
    .required("Email field is required")
    .email("Email is not valid ")
    .test(
        "check-email",
        "Email not allowed",
        value => value !== "admin@example.com"
    ),
    age: yup.number()
    .typeError("Age must be a number")
    .required("Age field is required")
    .positive("Age must be a positive number")
    .integer("Age must be an integer")
    .min(18, "Age must be at least 18"),

    phone: yup.number()
    .typeError("Phone must be a number")
    .required("Phone field is required")
    .positive("Phone must be a positive number")
    .integer("Phone must be an integer")
    .test(
        "check-phone",
        "Phone number must be 10 digits",
        value => value && value.toString().length === 10    
    ),
    address: yup.string()
    .required("Address field is required")


})