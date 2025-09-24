export const validateEmail = (email) => /\S+@\S+\.\S+/.test(email);
export const validatePassword = (password) => password.length >= 6;
export const validatePhone = (phone) => /^\d{10}$/.test(phone);
export const validateName = (name) => name.trim().length > 0;