import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Plus, Search, FolderKanban } from 'lucide-react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Card, ProjectCard } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Input, Textarea } from '../../components/common/Input';
import { Modal, ConfirmModal } from '../../components/common/Modal';
import { Badge, Tabs } from '../../components/common/UI';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { addProject, updateProject, deleteProject } from '../../firebase/firestore';

export const AdminProjects = () => {
  const { user, userData } = useAuth();
  const { success, error } = useToast();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const projects = userData?.projects || [];

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filter === 'all' || project.category === filter;
    return matchesSearch && matchesFilter;
  });

  const openAddModal = () => {
    setSelectedProject(null);
    reset({
      title: '',
      description: '',
      image: '',
      tech: '',
      category: 'web',
      link: '',
      status: 'active'
    });
    setIsModalOpen(true);
  };

  const openEditModal = (project) => {
    setSelectedProject(project);
    reset({
      title: project.title,
      description: project.description,
      image: project.image || '',
      tech: project.tech?.join(', ') || '',
      category: project.category || 'web',
      link: project.link || '',
      status: project.status || 'active'
    });
    setIsModalOpen(true);
  };

  const handleDelete = async () => {
    if (!selectedProject) return;
    setLoading(true);
    try {
      await deleteProject(user.uid, selectedProject.id);
      success('Project deleted successfully');
    } catch (err) {
      error('Failed to delete project');
    } finally {
      setLoading(false);
      setSelectedProject(null);
    }
  };

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const projectData = {
        ...data,
        tech: data.tech.split(',').map(t => t.trim()).filter(Boolean)
      };

      if (selectedProject) {
        await updateProject(user.uid, selectedProject.id, projectData);
        success('Project updated successfully');
      } else {
        await addProject(user.uid, projectData);
        success('Project added successfully');
      }
      setIsModalOpen(false);
      reset();
    } catch (err) {
      error('Failed to save project');
    } finally {
      setLoading(false);
    }
  };

  const tabs = [
    { id: 'all', label: 'All Projects' },
    { id: 'web', label: 'Web' },
    { id: 'mobile', label: 'Mobile' },
    { id: 'desktop', label: 'Desktop' }
  ];

  return (
    <DashboardLayout title="Projects" isAdmin>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row gap-4 justify-between">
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
          <Button icon={Plus} onClick={openAddModal}>
            Add Project
          </Button>
        </div>

        <Tabs tabs={tabs} activeTab={filter} onChange={setFilter} />

        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map(project => (
              <ProjectCard
                key={project.id}
                project={project}
                showActions
                onEdit={() => openEditModal(project)}
                onDelete={() => {
                  setSelectedProject(project);
                  setIsDeleteModalOpen(true);
                }}
              />
            ))}
          </div>
        ) : (
          <Card className="flex flex-col items-center justify-center py-16">
            <FolderKanban className="w-16 h-16 text-text-secondary opacity-50 mb-4" />
            <h3 className="text-lg font-semibold mb-2">No projects found</h3>
            <p className="text-text-secondary mb-4">
              {searchQuery ? 'Try a different search term' : 'Add your first project to get started'}
            </p>
            {!searchQuery && (
              <Button icon={Plus} onClick={openAddModal}>
                Add Project
              </Button>
            )}
          </Card>
        )}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={selectedProject ? 'Edit Project' : 'Add New Project'}
        size="lg"
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label="Project Title"
            placeholder="Enter project title"
            error={errors.title?.message}
            {...register('title', { required: 'Title is required' })}
          />

          <Textarea
            label="Description"
            placeholder="Describe your project..."
            rows={4}
            error={errors.description?.message}
            {...register('description', { required: 'Description is required' })}
          />

          <Input
            label="Image URL"
            placeholder="https://example.com/image.jpg"
            {...register('image')}
          />

          <Input
            label="Technologies (comma-separated)"
            placeholder="React, Node.js, MongoDB"
            error={errors.tech?.message}
            {...register('tech', { required: 'At least one technology is required' })}
          />

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-text-secondary">Category</label>
              <select
                {...register('category')}
                className="w-full px-4 py-2.5 rounded-lg bg-surface border border-white/10 text-text-primary focus:outline-none focus:border-primary"
              >
                <option value="web">Web</option>
                <option value="mobile">Mobile</option>
                <option value="desktop">Desktop</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-text-secondary">Status</label>
              <select
                {...register('status')}
                className="w-full px-4 py-2.5 rounded-lg bg-surface border border-white/10 text-text-primary focus:outline-none focus:border-primary"
              >
                <option value="active">Active</option>
                <option value="completed">Completed</option>
                <option value="archived">Archived</option>
              </select>
            </div>
          </div>

          <Input
            label="Project Link"
            placeholder="https://github.com/username/repo"
            {...register('link')}
          />

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="ghost"
              className="flex-1"
              onClick={() => setIsModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" className="flex-1" loading={loading}>
              {selectedProject ? 'Update' : 'Create'}
            </Button>
          </div>
        </form>
      </Modal>

      <ConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setSelectedProject(null);
        }}
        onConfirm={handleDelete}
        title="Delete Project"
        message="Are you sure you want to delete this project? This action cannot be undone."
        confirmText="Delete"
        variant="danger"
      />
    </DashboardLayout>
  );
};
