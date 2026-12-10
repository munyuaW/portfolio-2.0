import { FaGithub, FaWhatsapp } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";

import { profile } from "./profile";

import type { Social } from "../types";

export const socials: Social[] = [
  {
    name: "GitHub",
    url: "https://github.com/munyuaW",
    icon: FaGithub,
    ariaLabel: "Visit my Github profile",
  },

  {
    name: "Email",
    url: "mailto:mrmunyuajm@gmail.com",
    icon: MdOutlineEmail,
    ariaLabel: "Send me an email",
  },

  {
    name: "WhatsApp",
    url: `https://wa.me/${profile.whatsAppNumber ?? ""}?text=${encodeURIComponent(`Hi ${profile.name.split(" ")[0]}! I found your portfolio and would like to chat`)}`,
    icon: FaWhatsapp,
    ariaLabel: "Text me on WhatsApp",
  },
];
