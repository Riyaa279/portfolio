import project1 from "../assets/projects/project-1.webp";
import project2 from "../assets/projects/project-2.webp";


export const HERO_CONTENT = `I am a passionate full stack developer with a knack for crafting robust and scalable web applications.  I have honed my skills in front-end technologies like React as well as back-end technologies like Node.js, MySQL,ExpressJS and MongoDB. My goal is to leverage my expertise to create innovative solutions that drive business growth and deliver exceptional user experiences.`;

export const ABOUT_TEXT = `I am a dedicated and versatile full stack developer with a passion for creating efficient and user-friendly web applications. I have hands-on with a variety of technologies, including React, Next.js, Node.js, MySQL and MongoDB. My journey in web development began with a deep curiosity for how things work, and it has evolved into a career where I continuously strive to learn and adapt to new challenges. I thrive in collaborative environments and enjoy solving complex problems to deliver high-quality solutions. Outside of coding, I enjoy staying active, exploring new technologies, and contributing to open-source projects.`;



export const PROJECTS = [
  {
    title: "News-Room",
    image: project1,
    description:
      "A responsive News Room application built with ReactJS and Bootstrap that fetches real-time news using APIs, featuring category-based filtering, keyword search, and a clean, mobile-friendly interface.",
    technologies: ["ReactJS", "Bootstrap"],
    link: "https://github.com/Riyaa279"
  },
  {
    title: "AI-Virtual Assistant",
    image: project2,
    description:
      "An AI-powered virtual assistant built using the MERN stack, integrated with speech recognition and natural language processing to handle voice commands, manage tasks, and provide real-time responses with features like media handling (Cloudinary, Multer) and secure API communication (CORS).",
    technologies: ["MongoDB", "ExpressJS", "NodeJS", "ReactJS"],
    link: "https://virtualassistant-qidm.onrender.com"
  },


];


export const EDUCATION = [
  {
    degree: "Bachelor of Technology (B.Tech) in Computer Science-Data Science",
    institution: "ABES Engineering College",
    year: "2021 - 2025",
    description:
      "Focused on software development, data structures, algorithms, and web technologies. Worked on multiple academic projects and research papers, actively participated in hackathons, and collaborated on open-source contributions.",
  },
  {
    degree: "Senior Secondary (Class XII) - Science Stream",
    institution: "St.Fidelis College",
    year: "2019 - 2021",
    description:
      "Specialized in Physics, Chemistry, and Mathematics",
  },
  {
    degree: "Secondary (Class X)",
    institution: "St.Fidelis College",
    year: "2018 - 2019",
    description:
      "Completed secondary education with distinction, building a strong base in mathematics and computer fundamentals.",
  },
];

export const CONTACT = {

  phoneNo: "7800726978 ",
  email: "riyasharma7800726@gmail.com",
};
