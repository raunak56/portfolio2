import Link from "next/link";

import {
  RiGithubLine,
  RiLinkedinLine,
  RiMailLine,
  RiPhoneLine,
} from "react-icons/ri";

export const socialData = [
  {
    name: "Github",
    link: "https://github.com/raunak56",
    Icon: RiGithubLine,
  },
  {
    name: "LinkedIn",
    link: "https://www.linkedin.com/in/raunak-kumar-b718412b5",
    Icon: RiLinkedinLine,
  },
  {
    name: "Email",
    link: "mailto:raunak1000ku@gmail.com",
    Icon: RiMailLine,
  },
  {
    name: "Phone",
    link: "tel:+919064073956",
    Icon: RiPhoneLine,
  },
];

const Socials = () => {
  return (
    <div className="flex items-center gap-x-5 text-lg">
      {socialData.map((social, i) => (
        <Link
          key={i}
          title={social.name}
          href={social.link}
          target="_blank"
          rel="noreferrer noopener"
          className={`${
            social.name === "Github"
              ? "bg-accent rounded-full p-[5px] hover:text-white"
              : "hover:text-accent"
          } transition-all duration-300`}
        >
          <social.Icon aria-hidden />
          <span className="sr-only">{social.name}</span>
        </Link>
      ))}
    </div>
  );
};

export default Socials;
