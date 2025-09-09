import React from 'react';
import { motion } from 'framer-motion';
import './ClientsSection.css';

const ClientsSection = () => {
  const clients = [
    {
      id: 1,
      name: "SONY",
      logo: "SONY",
      testimonial: "Leo9 transformed our digital presence with innovative design solutions that exceeded our expectations.",
      industry: "Technology"
    },
    {
      id: 2,
      name: "HUGGIES",
      logo: "HUGGIES®",
      testimonial: "The team's attention to detail and user-centric approach resulted in a remarkable improvement in user engagement.",
      industry: "Consumer Goods"
    },
    {
      id: 3,
      name: "ETON SOLUTIONS",
      logo: "ETON SOLUTIONS®",
      testimonial: "Professional, creative, and results-driven. Leo9 delivered exactly what we needed for our platform.",
      industry: "Technology"
    },
    {
      id: 4,
      name: "KIMIRICA",
      logo: "KIMIRICA",
      testimonial: "Their design expertise helped us create a beautiful and functional e-commerce experience.",
      industry: "Beauty & Wellness"
    },
    {
      id: 5,
      name: "INDIUM",
      logo: "INDIUM",
      testimonial: "Outstanding work that perfectly captured our brand vision and improved our conversion rates.",
      industry: "Technology"
    },
    {
      id: 6,
      name: "Choice",
      logo: "Choice",
      testimonial: "The Joy of Earning platform design exceeded all our expectations and user feedback has been phenomenal.",
      industry: "Fintech"
    }
  ];

  const stats = [
    { number: "50+", label: "Projects Completed" },
    { number: "98%", label: "Client Satisfaction" },
    { number: "3+", label: "Years Experience" },
    { number: "24/7", label: "Support Available" }
  ];

  return (
    <section id="clients" className="clients-section">
      <div className="clients-container">
        <motion.div 
          className="clients-header"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="clients-title">Trusted by Industry Leaders</h2>
          <p className="clients-subtitle">
            We've helped businesses across various industries achieve their digital goals
          </p>
        </motion.div>

        <div className="clients-stats">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="stat-item"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="clients-testimonials">
          {clients.map((client, index) => (
            <motion.div
              key={client.id}
              className="testimonial-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5, scale: 1.02 }}
            >
              <div className="testimonial-content">
                <div className="quote-icon">"</div>
                <p className="testimonial-text">{client.testimonial}</p>
                <div className="testimonial-author">
                  <div className="client-logo">{client.logo}</div>
                  <div className="client-info">
                    <div className="client-name">{client.name}</div>
                    <div className="client-industry">{client.industry}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="clients-cta"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <h3>Ready to join our success stories?</h3>
          <p>Let's create something amazing together</p>
          <motion.button
            className="clients-cta-button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Start Your Project
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default ClientsSection;
