import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Plus, Briefcase, Calendar } from 'lucide-react';
import { format } from 'date-fns';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Input, Textarea } from '../../components/common/Input';
import { Modal, ConfirmModal } from '../../components/common/Modal';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { addExperience, updateExperience, deleteExperience } from '../../firebase/firestore';

export const AdminExperience = () => {
  const { user, userData } = useAuth();
  const { success, error } = useToast();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedExperience, setSelectedExperience] = useState(null);
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const experiences = userData?.experience || [];

  const openAddModal = () => {
    setSelectedExperience(null);
    reset({
      company: '',
      role: '',
      period: '',
      description: '',
      current: false
    });
    setIsModalOpen(true);
  };

  const openEditModal = (exp) => {
    setSelectedExperience(exp);
    reset({
      company: exp.company,
      role: exp.role,
      period: exp.period,
      description: exp.description || '',
      current: exp.current || false
    });
    setIsModalOpen(true);
  };

  const handleDelete = async () => {
    if (!selectedExperience) return;
    setLoading(true);
    try {
      await deleteExperience(user.uid, selectedExperience.id);
      success('Experience deleted successfully');
    } catch (err) {
      error('Failed to delete experience');
    } finally {
      setLoading(false);
      setSelectedExperience(null);
    }
  };

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      if (selectedExperience) {
        await updateExperience(user.uid, selectedExperience.id, data);
        success('Experience updated successfully');
      } else {
        await addExperience(user.uid, data);
        success('Experience added successfully');
      }
      setIsModalOpen(false);
      reset();
    } catch (err) {
      error('Failed to save experience');
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout title="Experience" isAdmin>
      <div className="space-y-6">
        <div className="flex justify-end">
          <Button icon={Plus} onClick={openAddModal}>
            Add Experience
          </Button>
        </div>

        {experiences.length > 0 ? (
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-accent" />
            <div className="space-y-6">
              {experiences.map((exp, index) => (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="relative pl-20"
                >
                  <div className="absolute left-5 w-6 h-6 rounded-full bg-background border-4 border-primary" />
                  <Card hover onClick={() => openEditModal(exp)}>
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-lg">{exp.role}</h3>
                        <p className="text-primary font-medium">{exp.company}</p>
                        <div className="flex items-center gap-2 mt-1 text-sm text-text-secondary">
                          <Calendar className="w-4 h-4" />
                          {exp.period}
                          {exp.current && (
                            <span className="px-2 py-0.5 rounded-full bg-success/20 text-success text-xs">
                              Current
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            openEditModal(exp);
                          }}
                          className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                        >
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedExperience(exp);
                            setIsDeleteModalOpen(true);
                          }}
                          className="p-2 rounded-lg hover:bg-error/20 text-error transition-colors"
                        >
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </div>
                    {exp.description && (
                      <p className="mt-3 text-text-secondary">{exp.description}</p>
                    )}
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        ) : (
          <Card className="flex flex-col items-center justify-center py-16">
            <Briefcase className="w-16 h-16 text-text-secondary opacity-50 mb-4" />
            <h3 className="text-lg font-semibold mb-2">No experience added</h3>
            <p className="text-text-secondary mb-4">Add your work history and education</p>
            <Button icon={Plus} onClick={openAddModal}>
              Add Experience
            </Button>
          </Card>
        )}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={selectedExperience ? 'Edit Experience' : 'Add New Experience'}
        size="lg"
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label="Company/Organization"
            placeholder="Company name"
            error={errors.company?.message}
            {...register('company', { required: 'Company is required' })}
          />

          <Input
            label="Role/Position"
            placeholder="Your role"
            error={errors.role?.message}
            {...register('role', { required: 'Role is required' })}
          />

          <Input
            label="Period"
            placeholder="Jan 2020 - Present"
            error={errors.period?.message}
            {...register('period', { required: 'Period is required' })}
          />

          <Textarea
            label="Description"
            placeholder="Describe your responsibilities and achievements..."
            rows={4}
            {...register('description')}
          />

          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              {...register('current')}
              className="w-4 h-4 rounded border-white/20 bg-surface text-primary focus:ring-primary"
            />
            <span className="text-sm">I currently work here</span>
          </label>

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
              {selectedExperience ? 'Update' : 'Create'}
            </Button>
          </div>
        </form>
      </Modal>

      <ConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setSelectedExperience(null);
        }}
        onConfirm={handleDelete}
        title="Delete Experience"
        message="Are you sure you want to delete this experience?"
        confirmText="Delete"
        variant="danger"
      />
    </DashboardLayout>
  );
};
