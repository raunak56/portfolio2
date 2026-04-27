import { motion } from "framer-motion";
import { useState } from "react";
import CountUp from "react-countup";
import {
  FaCss3,
  FaFigma,
  FaHtml5,
  FaJs,
  FaReact,
  FaWordpress,
  FaNodeJs,
  FaPython,
  FaGitAlt,
  FaLock,
} from "react-icons/fa";
import {
  SiAdobephotoshop,
  SiAdobexd,
  SiFramer,
  SiNextdotjs,
  SiTailwindcss,
  SiFastapi,
  SiFirebase,
  SiSupabase,
  SiMongodb,
  SiOpencv,
  SiTensorflow,
  SiPostman,
  SiGoogle,
} from "react-icons/si";

import Avatar from "../../components/Avatar";
import Circles from "../../components/Circles";
import { fadeIn } from "../../variants";

export const aboutData = [
  {
    title: "skills",
    info: [
      {
        title: "Frontend",
        stage: "React, Tailwind CSS, HTML, CSS, JavaScript",
        icons: [FaHtml5, FaCss3, FaJs, FaReact, SiTailwindcss, SiNextdotjs],
      },
      {
        title: "Backend",
        stage: "Node.js, Python, FastAPI",
        icons: [FaNodeJs, FaPython, SiFastapi],
      },
      {
        title: "Database",
        stage: "Firebase, Supabase, MongoDB",
        icons: [SiFirebase, SiSupabase, SiMongodb],
      },
      {
        title: "AI/ML",
        stage: "OpenCV, MediaPipe, TensorFlow",
        icons: [SiOpencv, SiGoogle, SiTensorflow],
      },
      {
        title: "Core Concepts",
        stage: "Data Structures, System Design, REST APIs, Auth",
        icons: [FaGitAlt, SiPostman, FaLock],
      },
    ],
  },
  {
    title: "experience",
    info: [
      {
        title: "AI Developer (Hackathon Project)",
        stage: "Built predictive maintenance system & anomaly detection",
      },
      {
        title: "Full-Stack Developer (Client Project)",
        stage: "Developed a comprehensive Clinic Management System",
      },
      {
        title: "Personal Projects",
        stage: "Gesture-controlled interfaces, web platforms",
      },
    ],
  },
  {
    title: "education",
    info: [
      {
        title: "Indus University",
        stage: "B.Tech",
      },
    ],
  },
  {
    title: "achievements",
    info: [
      {
        title: "Smart India Hackathon (SIH)",
        stage: "Built Alloc8AI - AI-based internship recommendations",
      },
      {
        title: "Decodex Hackathon",
        stage: "Innovative problem-solving and rapid prototyping",
      },
      {
        title: "Scaler Ascent Hackathon",
        stage: "Competitive coding and scalable dev challenge",
      },
      {
        title: "Oracle Cloud AI Foundations",
        stage: "Certified Associate - Foundational AI, ML & Cloud",
      },
      {
        title: "Competitive Exams",
        stage: "CDS prep (Discipline & analytical thinking)",
      },
    ],
  },
];

const About = () => {
  const [index, setIndex] = useState(0);

  return (
    <div className="h-full bg-primary/30 py-32 text-center xl:text-left">
      <Circles />

      {/* avatar img */}
      <motion.div
        variants={fadeIn("right", 0.2)}
        initial="hidden"
        animate="show"
        exit="hidden"
        className="hidden xl:flex absolute bottom-0 -left-[370px]"
      >
        <Avatar />
      </motion.div>

      <div className="container mx-auto h-full flex flex-col items-center xl:flex-row gap-x-6">
        {/* text */}
        <div className="flex-1 flex flex-col justify-center">
          <motion.h2
            variants={fadeIn("right", 0.2)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="h2"
          >
            Solving problems with <span className="text-accent">code</span> and AI.
          </motion.h2>
          <motion.p
            variants={fadeIn("right", 0.4)}
            initial="hidden"
            animate="show"
            className="max-w-[500px] mx-auto xl:mx-0 mb-6 xl:mb-12 px-2 xl:px-0 text-sm xl:text-base"
          >
            I’m a Full Stack Developer based in Ahmedabad with a strong interest in AI-driven applications and real-world problem solving. I’ve worked on projects like predictive maintenance systems, gesture-controlled interfaces, and full-stack web platforms. My focus is on building efficient, scalable, and user-friendly solutions using modern technologies. Currently, I’m exploring AI, system design, and backend architecture while preparing for competitive technical roles.
          </motion.p>

          {/* counters */}
          <motion.div
            variants={fadeIn("right", 0.6)}
            initial="hidden"
            animate="show"
            className="hidden md:flex md:max-w-xl xl:max-w-none mx-auto xl:mx-0 mb-8"
          >
            <div className="flex flex-1 xl:gap-x-6">
              {/* experience */}
              <div className="relative flex-1 after:w-[1px] after:h-full after:bg-white/10 after:absolute after:top-0 after:right-0">
                <div className="text-2xl xl:text-4xl font-extrabold text-accent mb-2">
                  <CountUp start={0} end={3} duration={5} />+
                </div>
                <div className="text-xs uppercase tracking-[1px] leading-[1.4] max-w-[100px]">
                  Years of coding.
                </div>
              </div>

              {/* projects */}
              <div className="relative flex-1 after:w-[1px] after:h-full after:bg-white/10 after:absolute after:top-0 after:right-0">
                <div className="text-2xl xl:text-4xl font-extrabold text-accent mb-2">
                  <CountUp start={0} end={15} duration={5} />+
                </div>
                <div className="text-xs uppercase tracking-[1px] leading-[1.4] max-w-[100px]">
                  Projects built.
                </div>
              </div>

              {/* hackathons */}
              <div className="relative flex-1 after:w-[1px] after:h-full after:bg-white/10 after:absolute after:top-0 after:right-0">
                <div className="text-2xl xl:text-4xl font-extrabold text-accent mb-2">
                  <CountUp start={0} end={5} duration={5} />+
                </div>
                <div className="text-xs uppercase tracking-[1px] leading-[1.4] max-w-[100px]">
                  Hackathons.
                </div>
              </div>

              {/* tools */}
              <div className="relative flex-1">
                <div className="text-2xl xl:text-4xl font-extrabold text-accent mb-2">
                  <CountUp start={0} end={20} duration={5} />+
                </div>
                <div className="text-xs uppercase tracking-[1px] leading-[1.4] max-w-[100px]">
                  Technologies learned.
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* info */}
        <motion.div
          variants={fadeIn("left", 0.4)}
          initial="hidden"
          animate="show"
          exit="hidden"
          className="flex flex-col w-full xl:max-w-[48%] h-[480px]"
        >
          <div className="flex gap-x-4 xl:gap-x-8 mx-auto xl:mx-0 mb-4">
            {aboutData.map((item, itemI) => (
              <div
                key={itemI}
                className={`${
                  index === itemI &&
                  "text-accent after:w-[100%] after:bg-accent after:transition-all after:duration-300"
                } cursor-pointer capitalize xl:text-lg relative after:w-8 after:h-[2px] after:bg-white after:absolute after:-bottom-1 after:left-0`}
                onClick={() => setIndex(itemI)}
              >
                {item.title}
              </div>
            ))}
          </div>

          <div className="py-2 xl:py-6 flex flex-col gap-y-2 xl:gap-y-4 items-center xl:items-start">
            {aboutData[index].info.map((item, itemI) => (
              <div
                key={itemI}
                className="flex-1 flex flex-col md:flex-row max-w-max gap-x-2 items-center text-center text-white/60"
              >
                {/* title */}
                <div className="font-light mb-2 md:mb-0">{item.title}</div>
                <div className="hidden md:flex">-</div>
                <div>{item.stage}</div>

                <div className="flex gap-x-4">
                  {/* icons */}
                  {item.icons?.map((Icon, iconI) => (
                    <div key={iconI} className="text-2xl text-white">
                      <Icon />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
