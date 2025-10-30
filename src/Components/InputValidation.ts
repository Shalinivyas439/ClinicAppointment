// // ✅ Name Validation (Configurable)
// export const validateName = (name, options = {}) => {
//   const {
//     required = true,
//     maxLength = 50,
//     customMessage = {},
//   } = options;

//   const regex = /^[A-Za-z\s]+$/;

//   if (required && !name) {
//     return { isValid: false, message: customMessage.required || "Name is required." };
//   }

//   if (name && !regex.test(name)) {
//     return { isValid: false, message: customMessage.invalid || "Only letters allowed in name." };
//   }

//   if (name && name.length > maxLength) {
//     return {
//       isValid: false,
//       message: customMessage.maxLength || `Name cannot exceed ${maxLength} characters.`,
//     };
//   }

//   return { isValid: true, message: "" };
// };

// // ✅ Contact Validation (Configurable)
// export const validateContact = (contact, options = {}) => {
//   const {
//     required = true,
//     length = 10,
//     customMessage = {},
//   } = options;

//   const regex = new RegExp(`^[0-9]{${length}}$`);

//   if (required && !contact) {
//     return { isValid: false, message: customMessage.required || "Contact number is required." };
//   }

//   if (contact && !regex.test(contact)) {
//     return {
//       isValid: false,
//       message: customMessage.invalid || `Enter a valid ${length}-digit contact number.`,
//     };
//   }

//   return { isValid: true, message: "" };
// };
