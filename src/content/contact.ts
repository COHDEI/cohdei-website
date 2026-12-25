import { getPublicContact } from "@/config/site";

export function getContactContent() {
  const contact = getPublicContact();

  return {
    title: "Contact",
    intro:
      "COHDEI welcomes serious enquiries from communities, volunteers and institutions who share a commitment to community health.",
    contact,
  };
}
