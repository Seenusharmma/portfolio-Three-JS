'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { fadeInUpVariants } from '@/lib/animations';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    type: 'freelance',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    await new Promise(resolve => setTimeout(resolve, 2000));

    alert('Thank you for your message! I\'ll get back to you soon.');
    setFormData({ name: '', email: '', message: '', type: 'freelance' });
    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section id="contact" className="section-padding bg-surface">
      <div className="container-custom">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUpVariants}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            Let's Build Something Amazing
          </h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            Available for freelance projects and internship opportunities. Let's create impactful solutions together.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUpVariants}
          >
            <div className="glass-effect p-8 rounded-xl h-full">
              <h3 className="text-2xl font-bold text-white mb-6">Get In Touch</h3>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-text-secondary mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-surface border border-divider rounded-lg text-white placeholder-text-muted focus:outline-none focus:border-primary transition-colors"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-text-secondary mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-surface border border-divider rounded-lg text-white placeholder-text-muted focus:outline-none focus:border-primary transition-colors"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="type" className="block text-sm font-medium text-text-secondary mb-2">
                    Project Type *
                  </label>
                  <select
                    id="type"
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-surface border border-divider rounded-lg text-white focus:outline-none focus:border-primary transition-colors"
                  >
                    <option value="freelance">Freelance Project</option>
                    <option value="internship">Internship Opportunity</option>
                    <option value="collaboration">Collaboration</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-text-secondary mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-surface border border-divider rounded-lg text-white placeholder-text-muted focus:outline-none focus:border-primary transition-colors resize-none"
                    placeholder="Tell me about your project..."
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={isSubmitting}
                  className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </motion.button>
              </form>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUpVariants}
            className="space-y-8"
          >
            <div className="glass-effect p-8 rounded-xl">
              <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>

              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold">@</span>
                  </div>
                  <div>
                    <div className="text-text-muted text-sm">Email</div>
                    <div className="text-white">roshansharma7250@gmail.com</div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold">📍</span>
                  </div>
                  <div>
                    <div className="text-text-muted text-sm">Location</div>
                    <div className="text-white">Bhubaneswar, Odisha, India</div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold">📱</span>
                  </div>
                  <div>
                    <div className="text-text-muted text-sm">Phone</div>
                    <div className="text-white">+91 6299616299</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-effect p-8 rounded-xl">
              <h3 className="text-2xl font-bold text-white mb-6">Current Status</h3>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-text-secondary">Freelance Projects</span>
                  <span className="px-3 py-1 bg-green-500/20 text-success rounded-full text-sm">Available</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-text-secondary">Internships</span>
                  <span className="px-3 py-1 bg-blue-500/20 text-secondary rounded-full text-sm">Open</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-text-secondary">Full-time Positions</span>
                  <span className="px-3 py-1 bg-purple-500/20 text-primary rounded-full text-sm">Considering</span>
                </div>
              </div>

              <div className="mt-6 p-4 bg-surface-soft rounded-lg">
                <p className="text-text-secondary text-sm">
                  I typically respond within 24 hours. For urgent inquiries, please mention it in your message.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;