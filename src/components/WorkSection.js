import React from 'react';
import { motion } from 'framer-motion';
import './WorkSection.css';

const WorkSection = () => {
  const projects = [
    {
      id: 1,
      title: "E-commerce Platform",
      category: "Web Design",
      description: "Modern e-commerce solution with seamless user experience",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
      tags: ["UI/UX", "E-commerce", "React"]
    },
    {
      id: 2,
      title: "Mobile Banking App",
      category: "Mobile Design",
      description: "Secure and intuitive banking experience for mobile users",
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=400&fit=crop",
      tags: ["Mobile", "Fintech", "iOS/Android"]
    },
    {
      id: 3,
      title: "SaaS Dashboard",
      category: "Web Application",
      description: "Comprehensive dashboard for business analytics and management",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
      tags: ["Dashboard", "Analytics", "SaaS"]
    },
    {
      id: 4,
      title: "Healthcare Portal",
      category: "Web Design",
      description: "Patient management system with appointment scheduling",
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&h=400&fit=crop",
      tags: ["Healthcare", "Portal", "Management"]
    },
    {
      id: 5,
      title: "Food Delivery App",
      category: "Mobile Design",
      description: "Food ordering and delivery platform with real-time tracking",
      image: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=600&h=400&fit=crop",
      tags: ["Food", "Delivery", "Mobile"]
    },
    {
      id: 6,
      title: "Real Estate Platform",
      category: "Web Design",
      description: "Property listing and virtual tour platform",
      image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&h=400&fit=crop",
      tags: ["Real Estate", "Virtual Tour", "Platform"]
    }
  ];

  return (
    <section id="work" className="work-section">
      <div className="work-container">
        <motion.div 
          className="work-header"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="work-title">Our Work</h2>
          <p className="work-subtitle">
            We create digital experiences that transform businesses and delight users
          </p>
        </motion.div>

        <div className="work-grid">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              className="work-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <div className="work-card-image">
                <img src={project.image} alt={project.title} />
                <div className="work-card-overlay">
                  <motion.button
                    className="work-card-button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    View Project
                  </motion.button>
                </div>
              </div>
              <div className="work-card-content">
                <div className="work-card-category">{project.category}</div>
                <h3 className="work-card-title">{project.title}</h3>
                <p className="work-card-description">{project.description}</p>
                <div className="work-card-tags">
                  {project.tags.map((tag, tagIndex) => (
                    <span key={tagIndex} className="work-tag">{tag}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="work-cta"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <h3>Ready to start your project?</h3>
          <motion.button
            className="work-cta-button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Get Started
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default WorkSection;
