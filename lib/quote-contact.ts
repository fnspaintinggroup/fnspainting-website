export function contactError(phone: string, email: string) {
  if (!phone && !email) return "Please enter a phone number or email address.";
  if (phone && !/^(?:0|\+?61)[23478]\d{8}$/.test(phone.replace(/[ ()-]/g, "")))
    return "Please check your Australian phone number.";
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return "Please check your email address.";
  return "";
}
