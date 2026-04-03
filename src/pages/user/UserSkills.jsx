import React from 'react';
import { motion } from 'framer-motion';
import { Code2 } from 'lucide-react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Card } from '../../components/common/Card';
import { Progress, Badge } from '../../components/common/UI';
import { useAuth } from '../../context/AuthContext';

const categories = [
  { value: 'frontend', label: 'Frontend', color: 'primary' },
  { value: 'backend', label: 'Backend', color: 'secondary' },
  { value: 'database', label: 'Database', color: 'accent' },
  { value: 'devops', label: 'DevOps', color: 'success' },
  { value: 'design', label: 'Design', color: 'warning' },
  { value: 'other', label: 'Other', color: 'error' }
];

export const UserSkills = () => {
  const { userData } = useAuth();
  const skills = userData?.skills || [];

  const groupedSkills = categories.reduce((acc, category) => {
    acc[category.value] = skills.filter(s => s.category === category.value);
    return acc;
  }, {});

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

  const getProficiencyColor = (value) => {
    if (value >= 80) return 'success';
    if (value >= 60) return 'primary';
    if (value >= 40) return 'secondary';
    return 'accent';
  };

  const getProficiencyLabel = (value) => {
    if (value >= 90) return 'Expert';
    if (value >= 70) return 'Advanced';
    if (value >= 50) return 'Intermediate';
    if (value >= 30) return 'Beginner';
    return 'Novice';
  };

  return (
    <DashboardLayout title="Skills" isAdmin={false}>
      <div className="space-y-6">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="space-y-6"
        >
          {skills.length > 0 ? (
            <>
              <Card>
                <h3 className="font-semibold mb-6">Skill Overview</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {Object.entries(groupedSkills).map(([category, categorySkills]) => {
                    const cat = categories.find(c => c.value === category);
                    return (
                      <div key={category} className="text-center p-4 rounded-lg bg-surface/50">
                        <p className="text-3xl font-bold text-gradient bg-gradient-to-r from-primary to-secondary bg-clip-text">
                          {categorySkills.length}
                        </p>
                        <p className="text-sm text-text-secondary mt-1">{cat?.label}</p>
                      </div>
                    );
                  })}
                </div>
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {categories.map(category => {
                  const categorySkills = groupedSkills[category.value];
                  if (categorySkills.length === 0) return null;

                  return (
                    <motion.div key={category.value} variants={item}>
                      <Card>
                        <div className="flex items-center gap-2 mb-4">
                          <Badge variant={category.color}>{category.label}</Badge>
                          <span className="text-sm text-text-secondary">
                            {categorySkills.length} skill{categorySkills.length !== 1 ? 's' : ''}
                          </span>
                        </div>
                        <div className="space-y-4">
                          {categorySkills.map(skill => (
                            <div key={skill.id} className="space-y-2">
                              <div className="flex items-center justify-between">
                                <span className="font-medium">{skill.name}</span>
                                <div className="flex items-center gap-2">
                                  <Badge 
                                    variant={getProficiencyColor(skill.proficiency)} 
                                    size="sm"
                                  >
                                    {getProficiencyLabel(skill.proficiency)}
                                  </Badge>
                                  <span className="text-sm text-text-secondary">
                                    {skill.proficiency}%
                                  </span>
                                </div>
                              </div>
                              <Progress 
                                value={skill.proficiency} 
                                showValue={false}
                                color={getProficiencyColor(skill.proficiency)}
                              />
                            </div>
                          ))}
                        </div>
                      </Card>
                    </motion.div>
                  );
                })}
              </div>
            </>
          ) : (
            <Card className="flex flex-col items-center justify-center py-16">
              <Code2 className="w-16 h-16 text-text-secondary opacity-50 mb-4" />
              <h3 className="text-lg font-semibold mb-2">No skills added</h3>
              <p className="text-text-secondary text-center">
                Skills will be displayed here once added to the portfolio.
              </p>
            </Card>
          )}
        </motion.div>
      </div>
    </DashboardLayout>
  );
};
