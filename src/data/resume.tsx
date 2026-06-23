import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Python } from "@/components/ui/svgs/python";
import { Golang } from "@/components/ui/svgs/golang";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Docker } from "@/components/ui/svgs/docker";
import { Kubernetes } from "@/components/ui/svgs/kubernetes";
import { Java } from "@/components/ui/svgs/java";
import { Csharp } from "@/components/ui/svgs/csharp";

export const DATA = {
  name: "Carlos Valdez",
  initials: "CV",
  url: "https://github.com/carlosvaldez1",
  location: "Bournemouth/Leicester, United Kingdom ",
  locationLink: "https://www.google.com/maps/place/Bournemouth",
  description:
    "Focused on building scalable systems, solving complex problems, and delivering practical technology solutions that create real value.",
  summary:
    "Computer Science graduate with hands-on experience in full-stack development, backend systems, and cloud-based applications. Skilled in building scalable architectures, secure authentication systems, and data-driven solutions using technologies such as TypeScript, React, Node.js, PostgreSQL, MongoDB, and Docker. Passionate about developing reliable software, improving system performance, and continuously expanding technical expertise.",
  avatarUrl: "/me.png",
  skills: [
    { name: "React", icon: ReactLight },
    { name: "Next.js", icon: NextjsIconDark },
    { name: "Typescript", icon: Typescript },
    { name: "Node.js", icon: Nodejs },
    { name: "Python", icon: Python },
    { name: "Go", icon: Golang },
    { name: "Postgres", icon: Postgresql },
    { name: "Docker", icon: Docker },
    { name: "Kubernetes", icon: Kubernetes },
    { name: "Java", icon: Java },
    { name: "C++", icon: Csharp },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: "carlosvaldez8382@gmail.com",
    tel: "07502706762",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/carlosvaldez1",
        icon: Icons.github,
        navbar: true,
      },

      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/carlos-valdez-31b925273/",
        icon: Icons.linkedin,

        navbar: true,
      },
     
      
      email: {
        name: "Send Email",
        url: "#",
        icon: Icons.email,

        navbar: false,
      },
    },
  },

  work: [
    {
      company: "Self Employed",
      title: "Freelance Full Stack Developer",
      location: "Remote",
      start: "Feb 2024",
      end: "Jul 2024",
      badges: [],
      logoUrl: undefined,
      description:
        "Delivered professional websites using HTML, CSS, JavaScript and React best practices. Improved website performance through optimization, caching and lazy loading. Enhanced SEO, responsive design and cross-browser compatibility while providing hosting and maintenance support for clients.",
    },
  ],
  education: [
    {
      school: "De Montfort University",
      degree: "BSc (Hons) Computer Science - Expected First Class",
      start: "2022",
      end: "2025",
      href: undefined,
      logoUrl: undefined,
    },
    {
      school: "Brockenhurst College",
      degree: "BTEC Extended Diploma in IT (A*A*A)",
      start: "2020",
      end: "2022",
      href: undefined,
      logoUrl: undefined,
    },
  ],
  projects: [
    {
      title: "EcoRoute Optimizer",
      dates: "2025",
      href: undefined,
      image: undefined,
      video: undefined,
      links: [],
      description:
        "Developed a Python tool that uses OpenStreetMap data and Dijkstra's algorithm to identify fuel-efficient driving routes and minimise carbon emissions.",
      technologies: [
        "Python",
        "OpenStreetMap",
        "NetworkX",
      ],
    },
    {
      title: "Learning Management System",
      dates: "2025",
      href: undefined,
      image: undefined,
      video: undefined,
      links: [],
      description:
        "Built a full-stack MERN application featuring authentication, course creation, enrolment, video delivery, progress tracking and payment processing.",
      technologies: [
        "MongoDB",
        "Express.js",
        "React",
        "Node.js",
      ],
    },
    {
      title: "Banking System",
      dates: "2025",
      href: undefined,
      image: undefined,
      video: undefined,
      links: [],
      description:
        "Developed a C++ banking system supporting account management, transactions, customer service requests and role-based access control.",
      technologies: [
        "C++",
        "STL",
        "Data Structures",
      ],
    },
  ],
} as const;
