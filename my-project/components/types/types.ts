export type BottomFormValues = {
  name: string;
  phone: string;
  privacyAccepted: boolean;
};
export type ContactValues = BottomFormValues & {
  mail: string;
  text: string;
};