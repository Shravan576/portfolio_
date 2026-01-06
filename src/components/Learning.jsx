import React from 'react';
import { motion } from 'framer-motion';
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaJava, FaDatabase, FaCogs } from 'react-icons/fa';
import './Learning.css';

const Learning = () => {
    const techStack = [
        { name: 'HTML5', icon: <FaHtml5 />, color: '#E34F26' },
        { name: 'CSS3', icon: <FaCss3Alt />, color: '#1572B6' },
        { name: 'JavaScript', icon: <FaJs />, color: '#F7DF1E' },
        { name: 'React', icon: <FaReact />, color: '#61DAFB' },
        { name: 'Node.js', icon: <FaNodeJs />, color: '#339933' },
    ];

    const seConcepts = [
        { title: 'SDLC', desc: 'Understanding of Software Development Life Cycle models.' },
        { title: 'Agile & Scrum', desc: 'Iterative development and team collaboration.' },
        { title: 'System Design', desc: 'Designing scalable and efficient architectures.' },
        { title: 'Testing', desc: 'Unit testing, integration testing, and QA processes.' },
        { title: 'UML', desc: 'Visualizing system design with Unified Modeling Language.' },
    ];

    return (
        <section id="learning" className="learning-section">
            <div className="container">
                <motion.h2
                    className="section-title"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    Learning & Expertise
                </motion.h2>

                <div className="learning-grid">
                    <motion.div
                        className="learning-card web-tech neo-card"
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        <h3><FaCogs className="card-icon" /> Web Technologies</h3>
                        <p className="card-desc">Building responsive, interactive, and modern web applications using the latest technologies.</p>
                        <div className="tech-icons">
                            {techStack.map((tech) => (
                                <div key={tech.name} className="tech-item" style={{ color: tech.color }}>
                                    {tech.icon}
                                    <span>{tech.name}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        className="learning-card se-concepts neo-card"
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        <h3><FaJava className="card-icon" /> Software Engineering</h3>
                        <p className="card-desc">Applying engineering principles to software development for reliability and scalability.</p>
                        <ul className="concepts-list">
                            {seConcepts.map((concept, index) => (
                                <li key={index}>
                                    <strong>{concept.title}:</strong> {concept.desc}
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Learning;
