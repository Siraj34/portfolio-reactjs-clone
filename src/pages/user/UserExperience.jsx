import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar } from 'lucide-react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Card } from '../../components/common/Card';
import { Badge } from '../../components/common/UI';
import { useAuth } from '../../context/AuthContext';

export const UserExperience = () => {
  const { userData } = useAuth();
  const experience = userData?.experience || [];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0 }
  };

  return (
    <DashboardLayout title="Experience" isAdmin={false}>
      <div className="space-y-6">
        {experience.length > 0 ? (
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="relative"
          >
            <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-accent" />
            
            <div className="space-y-8">
              {experience.map((exp, index) => (
                <motion.div
                  key={exp.id}
                  variants={item}
                  className="relative pl-20"
                >
                  <div className="absolute left-5 w-6 h-6 rounded-full bg-background border-4 border-primary flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  </div>
                  
                  <Card hover className="group">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      <div>
                        <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                          {exp.role}
                        </h3>
                        <p className="text-primary font-medium flex items-center gap-2 mt-1">
                          <Briefcase className="w-4 h-4" />
                          {exp.company}
                        </p>
                        <div className="flex items-center gap-2 mt-2 text-sm text-text-secondary">
                          <Calendar className="w-4 h-4" />
                          {exp.period}
                        </div>
                        {exp.current && (
                          <Badge variant="success" className="mt-2">Current Position</Badge>
                        )}
                      </div>
                    </div>
                    
                    {exp.description && (
                      <p className="mt-4 text-text-secondary leading-relaxed">
                        {exp.description}
                      </p>
                    )}
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ) : (
          <Card className="flex flex-col items-center justify-center py-16">
            <Briefcase className="w-16 h-16 text-text-secondary opacity-50 mb-4" />
            <h3 className="text-lg font-semibold mb-2">No experience added</h3>
            <p className="text-text-secondary text-center">
              Work history and education will be displayed here.
            </p>
          </Card>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="text-center bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/20">
            <h3 className="font-semibold text-lg mb-2">Interested in working together?</h3>
            <p className="text-text-secondary mb-4">
              I'm always open to discussing new projects and opportunities.
            </p>
            <a
              href="/dashboard/contact"
              className="inline-block px-6 py-2 bg-primary hover:bg-primary/90 rounded-lg font-medium transition-colors"
            >
              Get in Touch
            </a>
          </Card>
        </motion.div>
      </div>
    </DashboardLayout>
  );
};
