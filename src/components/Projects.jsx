import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import './Projects.css';

const Projects = () => {
    const projects = [
        {
            title: "AI-Based Portfolio",
            desc: "A futuristic portfolio website with AI chatbots and dynamic content generation.",
            tech: ["React", "OpenAI API", "Framer Motion"],
            link: "#",
            github: "#"
        },
        {
            title: "E-Commerce Platform",
            desc: "Full-stack shopping application with payment gateway integration and admin dashboard.",
            tech: ["MERN Stack", "Stripe", "Redux"],
            link: "#",
            github: "#"
        },
        {
            title: "Student Management System",
            desc: "Academic tool for tracking student attendance, grades, and assignments.",
            tech: ["Java", "MySQL", "Swing"],
            link: "#",
            github: "#"
        }
    ];

    return (
        <section id="projects" className="projects-section">
            <div className="container">
                <motion.h2
                    className="section-title"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                >
                    Featured Projects
                </motion.h2>

                <div className="projects-grid">
                    {projects.map((project, index) => (
                        <motion.div
                            className="project-card"
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.2 }}
                            viewport={{ once: true }}
                            whileHover={{
                                scale: 1.05,
                                rotateY: 5,
                                rotateX: -5,
                                zIndex: 10
                            }}
                            style={{ perspective: 1000 }}
                        >
                            <div className="card-inner">
                                <div className="project-content">
                                    <h3>{project.title}</h3>
                                    <p>{project.desc}</p>
                                    <div className="project-tech">
                                        {project.tech.map(t => <span key={t}>{t}</span>)}
                                    </div>
                                    <div className="project-links">
                                        <a href={project.github} className="icon-link"><FaGithub /> Code</a>
                                        <a href={project.link} className="icon-link"><FaExternalLinkAlt /> Live</a>
                                    </div>
                                </div>
                                <div className="card-glow"></div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
