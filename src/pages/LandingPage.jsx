import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Code2, FolderKanban, Briefcase, Mail, Github, Linkedin, Globe } from 'lucide-react';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge, Progress } from '../components/common/UI';

export const LandingPage = () => {
  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce solution with React and Node.js',
      image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=600&h=400&fit=crop',
      tech: ['React', 'Node.js', 'MongoDB']
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'Collaborative task management with real-time updates',
      image: 'https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?w=600&h=400&fit=crop',
      tech: ['Next.js', 'Firebase', 'Tailwind']
    },
    {
      id: 3,
      title: 'AI Dashboard',
      description: 'Analytics dashboard with machine learning insights',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
      tech: ['Python', 'React', 'TensorFlow']
    }
  ];

  const skills = [
    { name: 'React / Next.js', proficiency: 95 },
    { name: 'Node.js', proficiency: 90 },
    { name: 'TypeScript', proficiency: 88 },
    { name: 'Python', proficiency: 82 },
    { name: 'PostgreSQL', proficiency: 85 },
    { name: 'AWS / GCP', proficiency: 78 }
  ];

  const experience = [
    {
      role: 'Senior Full Stack Developer',
      company: 'Tech Innovators Inc.',
      period: '2022 - Present',
      description: 'Leading development of scalable web applications serving 1M+ users.'
    },
    {
      role: 'Software Engineer',
      company: 'StartupXYZ',
      period: '2020 - 2022',
      description: 'Built and maintained core product features using React and Node.js.'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <span className="text-xl font-bold text-white">P</span>
              </div>
              <span className="font-bold text-lg">Portfolio</span>
            </div>
            <div className="flex items-center gap-4">
              <Link to="/login">
                <Button variant="ghost">Sign In</Button>
              </Link>
              <Link to="/signup">
                <Button>Get Started</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <Badge variant="primary" className="mb-4">Welcome to my portfolio</Badge>
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="text-gradient">Full Stack</span>
              <br />
              Developer
            </h1>
            <p className="text-xl text-text-secondary mb-8 max-w-2xl mx-auto">
              I build exceptional digital experiences with modern technologies. 
              Passionate about clean code, user-centric design, and scalable solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/signup">
                <Button size="lg" icon={ArrowRight} iconPosition="right">
                  View My Work
                </Button>
              </Link>
              <Link to="/login">
                <Button size="lg" variant="outline">
                  Admin Login
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
            <p className="text-text-secondary">Some of my recent work</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card hover padding={false} className="overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6">
                    <h3 className="font-semibold text-lg mb-2">{project.title}</h3>
                    <p className="text-text-secondary text-sm mb-4">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech, idx) => (
                        <Badge key={idx} variant="primary" size="sm">{tech}</Badge>
                      ))}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-surface/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold mb-8">Skills & Expertise</h2>
              <div className="space-y-6">
                {skills.map((skill, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between">
                      <span className="font-medium">{skill.name}</span>
                      <span className="text-text-secondary">{skill.proficiency}%</span>
                    </div>
                    <Progress value={skill.proficiency} showValue={false} />
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold mb-8">Experience</h2>
              <div className="space-y-6">
                {experience.map((exp, index) => (
                  <Card key={index} hover>
                    <h3 className="font-semibold text-lg">{exp.role}</h3>
                    <p className="text-primary font-medium">{exp.company}</p>
                    <p className="text-sm text-text-secondary mt-1">{exp.period}</p>
                    <p className="text-text-secondary mt-3">{exp.description}</p>
                  </Card>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Let's Work Together</h2>
            <p className="text-text-secondary mb-8">
              Have a project in mind? I'd love to hear about it. Send me a message and let's create something amazing.
            </p>
            <Link to="/signup">
              <Button size="lg" icon={Mail}>
                Get in Touch
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <footer className="py-8 px-4 border-t border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <span className="text-sm font-bold text-white">P</span>
            </div>
            <span className="font-medium">Portfolio</span>
          </div>
          <div className="flex gap-4">
            <a href="#" className="p-2 rounded-lg hover:bg-white/10 transition-colors">
              <Github className="w-5 h-5" />
            </a>
            <a href="#" className="p-2 rounded-lg hover:bg-white/10 transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="#" className="p-2 rounded-lg hover:bg-white/10 transition-colors">
              <Globe className="w-5 h-5" />
            </a>
          </div>
          <p className="text-sm text-text-secondary">
            © 2024 Portfolio. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};
