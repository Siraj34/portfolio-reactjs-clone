import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  FolderKanban, 
  Code2, 
  Briefcase, 
  Mail,
  TrendingUp,
  Clock,
  ArrowRight
} from 'lucide-react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Card, StatCard } from '../../components/common/Card';
import { Badge } from '../../components/common/UI';
import { useAuth } from '../../context/AuthContext';
import { formatDistanceToNow } from 'date-fns';

export const AdminDashboard = () => {
  const { userData } = useAuth();
  const projects = userData?.projects || [];
  const skills = userData?.skills || [];
  const experience = userData?.experience || [];
  const messages = userData?.messages || [];

  const unreadMessages = messages.filter(m => !m.read).length;
  const recentMessages = messages.slice(0, 5);
  const recentProjects = projects.slice(0, 3);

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
    <DashboardLayout title="Dashboard" isAdmin>
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="space-y-6"
      >
        <motion.div variants={item}>
          <h2 className="text-lg font-semibold mb-4">Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              title="Total Projects"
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
            <StatCard
              title="Unread Messages"
              value={unreadMessages}
              icon={Mail}
              color="success"
            />
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div variants={item}>
            <Card>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold">Recent Projects</h3>
                <Link 
                  to="/admin/projects"
                  className="text-sm text-primary hover:text-primary/80 flex items-center gap-1"
                >
                  View all <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              {recentProjects.length > 0 ? (
                <div className="space-y-3">
                  {recentProjects.map(project => (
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
                        <p className="text-sm text-text-secondary truncate">
                          {project.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-text-secondary">
                  <FolderKanban className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>No projects yet</p>
                  <Link 
                    to="/admin/projects"
                    className="text-primary hover:text-primary/80 text-sm"
                  >
                    Add your first project
                  </Link>
                </div>
              )}
            </Card>
          </motion.div>

          <motion.div variants={item}>
            <Card>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold">Recent Messages</h3>
                <Link 
                  to="/admin/messages"
                  className="text-sm text-primary hover:text-primary/80 flex items-center gap-1"
                >
                  View all <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              {recentMessages.length > 0 ? (
                <div className="space-y-3">
                  {recentMessages.map(message => (
                    <div
                      key={message.id}
                      className={`p-3 rounded-lg ${
                        message.read ? 'bg-surface/50' : 'bg-primary/10 border border-primary/20'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="font-medium truncate">{message.from}</p>
                          <p className="text-sm text-text-secondary truncate">
                            {message.subject}
                          </p>
                        </div>
                        {!message.read && (
                          <Badge variant="primary" size="sm">New</Badge>
                        )}
                      </div>
                      <p className="text-xs text-text-secondary mt-2 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {formatDistanceToNow(new Date(message.createdAt), { addSuffix: true })}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-text-secondary">
                  <Mail className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>No messages yet</p>
                </div>
              )}
            </Card>
          </motion.div>
        </div>

        <motion.div variants={item}>
          <Card>
            <h3 className="font-semibold mb-4">Quick Actions</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Link
                to="/admin/projects"
                className="flex flex-col items-center gap-2 p-4 rounded-lg bg-surface/50 hover:bg-surface transition-colors group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <FolderKanban className="w-6 h-6 text-primary" />
                </div>
                <span className="text-sm font-medium">Add Project</span>
              </Link>
              <Link
                to="/admin/skills"
                className="flex flex-col items-center gap-2 p-4 rounded-lg bg-surface/50 hover:bg-surface transition-colors group"
              >
                <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Code2 className="w-6 h-6 text-secondary" />
                </div>
                <span className="text-sm font-medium">Add Skill</span>
              </Link>
              <Link
                to="/admin/experience"
                className="flex flex-col items-center gap-2 p-4 rounded-lg bg-surface/50 hover:bg-surface transition-colors group"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Briefcase className="w-6 h-6 text-accent" />
                </div>
                <span className="text-sm font-medium">Add Experience</span>
              </Link>
              <Link
                to="/admin/settings"
                className="flex flex-col items-center gap-2 p-4 rounded-lg bg-surface/50 hover:bg-surface transition-colors group"
              >
                <div className="w-12 h-12 rounded-xl bg-success/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <TrendingUp className="w-6 h-6 text-success" />
                </div>
                <span className="text-sm font-medium">Settings</span>
              </Link>
            </div>
          </Card>
        </motion.div>
      </motion.div>
    </DashboardLayout>
  );
};
