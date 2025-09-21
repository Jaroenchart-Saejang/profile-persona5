import React, { useState } from 'react';
import { Mail, Github, FileText } from 'lucide-react';
import { PROFILE } from '../data/content.js';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [showSuccess, setShowSuccess] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters long';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 5000);
      setFormData({ name: '', email: '', message: '' });
    }
  };

  const isFormValid = formData.name.trim() && 
                     formData.email.trim() && 
                     /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email) &&
                     formData.message.trim().length >= 10;

  return (
    <section id="contact" className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Get In Touch
          </h2>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="contact-form">
            <h3 className="text-xl font-bold text-foreground mb-6">Send me a message</h3>
            
            {showSuccess && (
              <div className="mb-6 p-4 bg-secondary text-p5-black border-2 border-accent font-semibold">
                Message ready—wire backend later!
              </div>
            )}
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  maxLength="100"
                  className="w-full px-3 py-2 border-2 border-accent bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent"
                  aria-invalid={errors.name ? 'true' : 'false'}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                />
                {errors.name && (
                  <p id="name-error" className="mt-1 text-sm text-accent" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  maxLength="200"
                  className="w-full px-3 py-2 border-2 border-accent bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent"
                  aria-invalid={errors.email ? 'true' : 'false'}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                />
                {errors.email && (
                  <p id="email-error" className="mt-1 text-sm text-accent" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleInputChange}
                  maxLength="1000"
                  className="w-full px-3 py-2 border-2 border-accent bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent resize-vertical"
                  aria-invalid={errors.message ? 'true' : 'false'}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                />
                {errors.message && (
                  <p id="message-error" className="mt-1 text-sm text-accent" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>
              
              <button
                type="submit"
                disabled={!isFormValid}
                className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
              >
                Send Message
              </button>
            </form>
          </div>
          
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-bold text-foreground mb-6">Let's connect</h3>
              <p className="text-lg text-foreground mb-8">
                I'm always interested in hearing about new opportunities and interesting projects. 
                Whether you have a question or just want to say hi, feel free to reach out!
              </p>
            </div>
            
            <div className="space-y-4">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-3 p-4 bg-card border-2 border-accent hover:border-secondary text-foreground hover:text-accent focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
              >
                <Mail className="h-6 w-6" />
                <span className="font-medium">{PROFILE.email}</span>
              </a>
              
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer noopener"
                className="flex items-center gap-3 p-4 bg-card border-2 border-accent hover:border-secondary text-foreground hover:text-accent focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
              >
                <Github className="h-6 w-6" />
                <span className="font-medium">GitHub Profile</span>
              </a>
              
              <a
                href={PROFILE.cvUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="flex items-center gap-3 p-4 bg-card border-2 border-accent hover:border-secondary text-foreground hover:text-accent focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
              >
                <FileText className="h-6 w-6" />
                <span className="font-medium">Download CV</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;