export interface CheckoutDetails {
  name: string;
  phone: string;
  city: string;
  address: string;
  landmark: string;
  instructions: string;
}
export function validateCheckout(
  details: CheckoutDetails,
  step: number,
): Partial<Record<keyof CheckoutDetails, string>> {
  const errors: Partial<Record<keyof CheckoutDetails, string>> = {};
  if (step === 0) {
    if (!details.name.trim()) errors.name = "Enter your full name.";
    if (!/^(?:\+92|0092|92|0)3\d{9}$/.test(details.phone.replace(/[\s-]/g, "")))
      errors.phone = "Enter a valid Pakistani mobile number, e.g. 0300 1234567.";
  }
  if (step === 1) {
    if (!details.city.trim()) errors.city = "Enter your city.";
    if (!details.address.trim()) errors.address = "Enter your delivery address.";
  }
  return errors;
}
