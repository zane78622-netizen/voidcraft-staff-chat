/** Returns a Romanian error message, or null when the password change form is valid. */
export function passwordChangeError(oldPw: string, newPw: string, confirmPw: string): string | null {
  if (!oldPw) return "Introdu parola veche.";
  if (newPw.length < 8) return "Parola nouă trebuie să aibă cel puțin 8 caractere.";
  if (newPw !== confirmPw) return "Cele două parole noi nu sunt identice.";
  if (newPw === oldPw) return "Parola nouă trebuie să fie diferită de cea veche.";
  return null;
}
