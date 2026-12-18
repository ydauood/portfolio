// Gmail's web compose page: mailto: does nothing on computers with no mail app set up
export const gmailUrl = (subject = "", body = "") =>
  `https://mail.google.com/mail/?${new URLSearchParams({ view: "cm", fs: "1", to: "dauoodyaseen@gmail.com", su: subject, body })}`;
