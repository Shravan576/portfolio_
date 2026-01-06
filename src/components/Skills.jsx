import React from 'react';
import { motion } from 'framer-motion';
import { FaCode, FaTools, FaDatabase, FaServer } from 'react-icons/fa';
import './Skills.css';

const Skills = () => {
    const skillCategories = [
        {
            title: "Languages",
            icon: <FaCode />,
            skills: [
                { name: "Java", level: 90 },
                { name: "JavaScript (ES6+)", level: 85 },
                { name: "HTML/CSS", level: 95 },
                { name: "Python", level: 80 }
            ]
        },
        {
            title: "Frameworks & Libs",
            icon: <FaTools />,
            skills: [
                { name: "React", level: 85 },
                { name: "Node.js", level: 75 },
                { name: "Express", level: 75 },
                { name: "Tailwind / Bootstrap", level: 90 }
            ]
        },
        {
            title: "Databases & Tools",
            icon: <FaDatabase />,
            skills: [
                { name: "MongoDB", level: 80 },
                { name: "MySQL", level: 85 },
                { name: "Git & GitHub", level: 90 },
                { name: "VS Code", level: 95 }
            ]
        }
    ];

    return (
        <section id="skills" className="skills-section">
            <div className="container">
                <motion.h2
                    className="section-title"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                >
                    Technical Proficiency
                </motion.h2>

                <div className="skills-grid">
                    {skillCategories.map((category, index) => (
                        <motion.div
                            className="skill-category neo-card"
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.2 }}
                            viewport={{ once: true }}
                            whileHover={{
                                scale: 1.02,
                                rotateX: 5,
                                rotateY: 5,
                                transition: { duration: 0.2 }
                            }}
                            style={{ perspective: 1000 }}
                        >
                            <div className="category-header">
                                <span className="category-icon">{category.icon}</span>
                                <h3>{category.title}</h3>
                            </div>

                            <div className="skill-list">
                                {category.skills.map((skill, idx) => (
                                    <div className="skill-item" key={idx}>
                                        <div className="skill-info">
                                            <span>{skill.name}</span>
                                            <span>{skill.level}%</span>
                                        </div>
                                        <div className="skill-bar-bg">
                                            <motion.div
                                                className="skill-bar-fill"
                                                initial={{ width: 0 }}
                                                whileInView={{ width: `${skill.level}%` }}
                                                transition={{ duration: 1, delay: 0.5 + (idx * 0.1) }}
                                                viewport={{ once: true }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
