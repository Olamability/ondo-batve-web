export type ProcessStep = {
  title: string;
  description: string;
};

/**
 * SAMPLE CONTENT: confirm the real procedure with the Board
 * before launch. Later this will come from the CMS.
 */
export const tradeTestSteps: ProcessStep[] = [
  {
    title: "Register",
    description: "Sign up with your details and tell us your trade.",
  },
  {
    title: "Get assessed",
    description: "Show your skills in a practical assessment for your trade.",
  },
  {
    title: "Receive your certificate",
    description:
      "Pass the assessment and receive an official trade test certificate.",
  },
  {
    title: "Be verified",
    description: "Employers can check your certificate online in seconds.",
  },
];
