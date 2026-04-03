import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, FolderKanban, ExternalLink, Github } from 'lucide-react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Card, ProjectCard } from '../../components/common/Card';
import { Modal } from '../../components/common/Modal';
import { Badge, Tabs } from '../../components/common/UI';
import { useAuth } from '../../context/AuthContext';

export const UserProjects = () => {
  const { userData } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const projects = userData?.projects || [];

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.tech?.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesFilter = filter === 'all' || project.category === filter;
    return matchesSearch && matchesFilter;
  });

  const tabs = [
    { id: 'all', label: 'All' },
    { id: 'web', label: 'Web' },
    { id: 'mobile', label: 'Mobile' },
    { id: 'desktop', label: 'Desktop' }
  ];

  return (
    <DashboardLayout title="Projects" isAdmin={false}>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
            <input
              type="text"
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg bg-surface border border-white/10 text-text-primary placeholder:text-text-secondary focus:outline-none focus:border-primary"
            />
          </div>
        </div>

        <Tabs tabs={tabs} activeTab={filter} onChange={setFilter} />

        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map(project => (
              <ProjectCard
                key={project.id}
                project={project}
                onClick={() => setSelectedProject(project)}
              />
            ))}
          </div>
        ) : (
          <Card className="flex flex-col items-center justify-center py-16">
            <FolderKanban className="w-16 h-16 text-text-secondary opacity-50 mb-4" />
            <h3 className="text-lg font-semibold mb-2">No projects found</h3>
            <p className="text-text-secondary">
              {searchQuery ? 'Try a different search term' : 'No projects available'}
            </p>
          </Card>
        )}
      </div>

      <Modal
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
        title={selectedProject?.title || ''}
        size="lg"
      >
        {selectedProject && (
          <div className="space-y-6">
            {selectedProject.image && (
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-64 object-cover rounded-lg"
              />
            )}

            <div>
              <h4 className="text-sm text-text-secondary mb-1">Description</h4>
              <p className="text-text-primary">{selectedProject.description}</p>
            </div>

            {selectedProject.tech && selectedProject.tech.length > 0 && (
              <div>
                <h4 className="text-sm text-text-secondary mb-2">Technologies</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((tech, idx) => (
                    <Badge key={idx} variant="primary">{tech}</Badge>
                  ))}
                </div>
              </div>
            )}

            {selectedProject.link && (
              <div className="flex gap-3">
                {selectedProject.link && (
                  <a
                    href={selectedProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary/90 rounded-lg font-medium transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Live Demo
                  </a>
                )}
                {selectedProject.github && (
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-surface hover:bg-white/10 rounded-lg font-medium transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    Source Code
                  </a>
                )}
              </div>
            )}
          </div>
        )}
      </Modal>
    </DashboardLayout>
  );
};
