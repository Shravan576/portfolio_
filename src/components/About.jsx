import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import './About.css';

const About = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section id="about" className="about-section">
            <div className="container about-container" ref={ref}>
                <motion.h2
                    className="section-title"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 0.6 }}
                >
                    About Me
                </motion.h2>

                <div className="about-content">
                    <motion.div
                        className="about-image-wrapper"
                        initial={{ opacity: 0, x: -50 }}
                        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <div className="about-image-placeholder neo-card">
                            {/* Placeholder for real image */}
                            <span>Image</span>
                        </div>
                        <div className="about-image-backdrop"></div>
                    </motion.div>

                    <motion.div
                        className="about-text"
                        initial={{ opacity: 0, x: 50 }}
                        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        <h3>My Journey</h3>
                        <p>
                            I am <strong>Shravan Sulgekar</strong>, a 3rd year Computer Engineering student with a strong interest in <strong>Web Development</strong> and <strong>Software Engineering</strong>. I enjoy creating responsive websites and developing practical software solutions that solve real-world problems.
                        </p>
                        <p>
                            My academic journey has given me a solid foundation in programming, data structures, and software development principles. I am continuously learning modern web technologies and software engineering practices such as system design, testing, and project documentation.
                        </p>
                        <p>
                            I am passionate about improving my skills, working on innovative projects, and growing into a full-stack developer capable of building efficient, secure, and scalable applications.
                        </p>

                        <div className="about-stats">
                            <div className="stat-item">
                                <span className="stat-number">3rd</span>
                                <span className="stat-label">Year Student</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-number">4+</span>
                                <span className="stat-label">Projects</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
