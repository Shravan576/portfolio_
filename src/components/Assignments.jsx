import React from 'react';
import { motion } from 'framer-motion';
import { FaBriefcase, FaSyringe, FaCalendarAlt, FaTools, FaCode, FaMobileAlt } from 'react-icons/fa';
import './Assignments.css';

const Assignments = () => {
    const assignments = [
        {
            title: 'Job Recruitment System',
            desc: 'A comprehensive generic platform connecting job seekers with employers. Features include resume parsing, job posting, and application tracking.',
            tools: ['Java', 'Spring Boot', 'MySQL'],
            icon: <FaBriefcase />,
            color: '#00d4ff'
        },
        {
            title: 'Vaccine Alert App',
            desc: 'Mobile application to notify users about vaccine availability and schedules. Includes reminders and clinic locator.',
            tools: ['Flutter', 'Firebase', 'Dart'],
            icon: <FaSyringe />,
            color: '#ff0055'
        },
        {
            title: 'Event Management',
            desc: 'Web-based solution for organizing and booking events. Handles user registration, ticketing, and venue management.',
            tools: ['MERN Stack', 'Redux', 'Stripe'],
            icon: <FaCalendarAlt />,
            color: '#bf00ff'
        },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.3
            }
        }
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 50, rotateX: -10 },
        visible: {
            opacity: 1,
            y: 0,
            rotateX: 0,
            transition: { type: "spring", stiffness: 100, damping: 12 }
        }
    };

    return (
        <section id="assignments" className="assignments-section">
            <div className="container">
                <motion.h2
                    className="section-title"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    Key Assignments & Projects
                </motion.h2>

                <motion.div
                    className="assignments-grid single-grid"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                >
                    {assignments.map((assign, index) => (
                        <motion.div
                            className="assignment-card neo-card"
                            key={index}
                            variants={cardVariants}
                            whileHover={{
                                scale: 1.05,
                                translateY: -10,
                                boxShadow: `0 15px 30px -5px ${assign.color}40`,
                                borderColor: assign.color
                            }}
                        >
                            <div className="card-icon-wrapper" style={{ color: assign.color, borderColor: assign.color }}>
                                {assign.icon}
                            </div>
                            <h4>{assign.title}</h4>
                            <p>{assign.desc}</p>
                            <div className="tags">
                                {assign.tools.map(tool => (
                                    <span key={tool} style={{ borderColor: `${assign.color}40`, color: assign.color }}>
                                        {tool}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Assignments;
