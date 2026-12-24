import { getPublicContact } from "@/config/site";

export function getContactContent() {
  const contact = getPublicContact();

  return {
    title: "Contact",
    intro:
      "Official email addresses and external registration links will appear here when they are confirmed. Until then, this page records the channels COHDEI intends to use.",
    contact,
  };
}
