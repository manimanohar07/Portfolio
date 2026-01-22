import './App.css';
import'./Home.css';
import './Navbar.css';
import Navbar from './Navbar';
import Home from './Home';
import About from './About';
import Skills from './Skills';
import Projects from './Projects';
import Contact from './Contact';
import Footer from './Footer';

function App() {
  const profilePic={
    src:"/images/1.jpg",
    alt:"Mani Manohar",
    pdf:"/image/Mani manohar Resume.pdf"
  }
  const skillsList=[{name:"HTML",level:90},{name:"CSS",level:70},{name:"JavaScript",level:60},{name:"React.js",level:70},{name:"Git",level:60},{name:"Github",level:60}];
  const projects = [
   {
    title: "E-Commerce UI",
    description: "A responsive e-commerce user interface built using React with reusable components and clean layout.",
    tech: ["React", "CSS", "JavaScript"],
    github: "https://github.com/yourusername/ecommerce-ui",
    live: ""
  },
  {
    title: "Todo App",
    description:
      "A simple task management app to add, delete, and track daily tasks.",
    tech: ["React", "useState"],
    github: "https://github.com/yourname/todo-app",
    live: ""
  },
  {
    title: "Portfolio Website",
    description:
      "Personal portfolio to showcase my skills, projects, and learning journey.",
    tech: ["React", "CSS"],
    github: "https://github.com/yourname/portfolio",
    live: ""
  },
  {
    title: "Weather App",
    description: "A weather application that fetches real-time weather data using a public API and displays city-based results.",
    tech: ["React", "API", "CSS"],
    github: "https://github.com/yourusername/weather-app",
    live: ""
  },
  {
    title: "Blog UI",
    description: "A blog user interface built using React Router with dynamic routing for blog list and blog details pages.",
    tech: ["React", "React Router", "CSS"],
    github: "https://github.com/yourusername/blog-ui",
    live: ""
  },
  {
    title: "Employee Management App",
    description:
      "A React application to display and manage employee details using reusable components.",
    tech: ["React", "Props", "CSS"],
    github: "https://github.com/yourname/employee-app",
    live: ""
  },
];

  return (
    <div className="App">
      <Navbar/>
      <div className="page-bg">
      <Home profile={profilePic}/>
      </div>
      <About/>
      <Skills skills={skillsList}/>
      <Projects projects={projects}/>
      <Contact />
      <Footer/>
    </div>
  );
}

export default App;
