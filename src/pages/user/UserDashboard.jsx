import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FolderKanban, Code2, Briefcase, Mail, ArrowRight, Github, Linkedin, Globe } from 'lucide-react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Card, StatCard } from '../../components/common/Card';
import { Avatar, Badge, Progress } from '../../components/common/UI';
import { useAuth } from '../../context/AuthContext';

export const UserDashboard = () => {
  const { userData } = useAuth();
  const projects = userData?.projects || [];
  const skills = userData?.skills || [];
  const experience = userData?.experience || [];
  const profile = userData?.profile || {};

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <DashboardLayout title="Portfolio" isAdmin={false}>
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="space-y-6"
      >
        <motion.div variants={item}>
          <Card className="relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-secondary/10 to-accent/20" />
            <div className="relative flex flex-col md:flex-row items-center gap-6">
              <Avatar
                src={profile.avatar}
                name={profile.name}
                size="xl"
              />
              <div className="text-center md:text-left">
                <h1 className="text-2xl font-bold">{profile.name || 'Portfolio Owner'}</h1>
                <p className="text-text-secondary mt-1">{profile.bio || 'Welcome to my portfolio'}</p>
                <div className="flex flex-wrap justify-center md:justify-start gap-2 mt-4">
                  {profile.social?.github && (
                    <a
                      href={profile.social.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-surface hover:bg-white/10 transition-colors"
                    >
                      <Github className="w-5 h-5" />
                    </a>
                  )}
                  {profile.social?.linkedin && (
                    <a
                      href={profile.social.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-surface hover:bg-white/10 transition-colors"
                    >
                      <Linkedin className="w-5 h-5" />
                    </a>
                  )}
                  {profile.social?.website && (
                    <a
                      href={profile.social.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-surface hover:bg-white/10 transition-colors"
                    >
                      <Globe className="w-5 h-5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div variants={item}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <StatCard
              title="Projects"
              value={projects.length}
              icon={FolderKanban}
              color="primary"
            />
            <StatCard
              title="Skills"
              value={skills.length}
              icon={Code2}
              color="secondary"
            />
            <StatCard
              title="Experience"
              value={experience.length}
              icon={Briefcase}
              color="accent"
            />
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div variants={item}>
            <Card>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold">Featured Projects</h3>
                <Link 
                  to="/dashboard/projects"
                  className="text-sm text-primary hover:text-primary/80 flex items-center gap-1"
                >
                  View all <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              {projects.slice(0, 3).length > 0 ? (
                <div className="space-y-3">
                  {projects.slice(0, 3).map(project => (
                    <div
                      key={project.id}
                      className="flex items-center gap-4 p-3 rounded-lg bg-surface/50 hover:bg-surface transition-colors"
                    >
                      {project.image && (
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-12 h-12 rounded-lg object-cover"
                        />
                      )}
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate">{project.title}</p>
                        <div className="flex gap-2 mt-1">
                          {project.tech?.slice(0, 2).map((tech, idx) => (
                            <Badge key={idx} size="sm">{tech}</Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-text-secondary">
                  <FolderKanban className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>No projects yet</p>
                </div>
              )}
            </Card>
          </motion.div>

          <motion.div variants={item}>
            <Card>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold">Top Skills</h3>
                <Link 
                  to="/dashboard/skills"
                  className="text-sm text-primary hover:text-primary/80 flex items-center gap-1"
                >
                  View all <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              {skills.length > 0 ? (
                <div className="space-y-4">
                  {skills.slice(0, 5).map(skill => (
                    <div key={skill.id} className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span className="font-medium">{skill.name}</span>
                        <span className="text-text-secondary">{skill.proficiency}%</span>
                      </div>
                      <Progress value={skill.proficiency} showValue={false} size="sm" />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-text-secondary">
                  <Code2 className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>No skills added</p>
                </div>
              )}
            </Card>
          </motion.div>
        </div>

        <motion.div variants={item}>
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Experience</h3>
              <Link 
                to="/dashboard/experience"
                className="text-sm text-primary hover:text-primary/80 flex items-center gap-1"
              >
                View all <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            {experience.length > 0 ? (
              <div className="space-y-4">
                {experience.slice(0, 3).map(exp => (
                  <div key={exp.id} className="flex gap-4">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2" />
                    <div>
                      <p className="font-medium">{exp.role}</p>
                      <p className="text-sm text-primary">{exp.company}</p>
                      <p className="text-xs text-text-secondary">{exp.period}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-text-secondary">
                <Briefcase className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>No experience added</p>
              </div>
            )}
          </Card>
        </motion.div>

        <motion.div variants={item}>
          <Card className="text-center">
            <Mail className="w-12 h-12 mx-auto mb-4 text-primary opacity-50" />
            <h3 className="font-semibold text-lg mb-2">Get in Touch</h3>
            <p className="text-text-secondary mb-4">
              Interested in working together? Feel free to send a message!
            </p>
            <Link to="/dashboard/contact">
              <button className="px-6 py-2 bg-primary hover:bg-primary/90 rounded-lg font-medium transition-colors">
                Send Message
              </button>
            </Link>
          </Card>
        </motion.div>
      </motion.div>
    </DashboardLayout>
  );
};
