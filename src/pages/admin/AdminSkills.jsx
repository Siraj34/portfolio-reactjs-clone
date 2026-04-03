import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Plus, Code2 } from 'lucide-react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';
import { Modal, ConfirmModal } from '../../components/common/Modal';
import { Progress, Badge } from '../../components/common/UI';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { addSkill, updateSkill, deleteSkill } from '../../firebase/firestore';

const categories = [
  { value: 'frontend', label: 'Frontend' },
  { value: 'backend', label: 'Backend' },
  { value: 'database', label: 'Database' },
  { value: 'devops', label: 'DevOps' },
  { value: 'design', label: 'Design' },
  { value: 'other', label: 'Other' }
];

export const AdminSkills = () => {
  const { user, userData } = useAuth();
  const { success, error } = useToast();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, reset, watch, formState: { errors } } = useForm();
  const skills = userData?.skills || [];
  
  const proficiency = watch('proficiency', 50);

  const groupedSkills = categories.reduce((acc, category) => {
    acc[category.value] = skills.filter(s => s.category === category.value);
    return acc;
  }, {});

  const openAddModal = () => {
    setSelectedSkill(null);
    reset({
      name: '',
      category: 'frontend',
      proficiency: 50
    });
    setIsModalOpen(true);
  };

  const openEditModal = (skill) => {
    setSelectedSkill(skill);
    reset({
      name: skill.name,
      category: skill.category,
      proficiency: skill.proficiency
    });
    setIsModalOpen(true);
  };

  const handleDelete = async () => {
    if (!selectedSkill) return;
    setLoading(true);
    try {
      await deleteSkill(user.uid, selectedSkill.id);
      success('Skill deleted successfully');
    } catch (err) {
      error('Failed to delete skill');
    } finally {
      setLoading(false);
      setSelectedSkill(null);
    }
  };

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      if (selectedSkill) {
        await updateSkill(user.uid, selectedSkill.id, data);
        success('Skill updated successfully');
      } else {
        await addSkill(user.uid, data);
        success('Skill added successfully');
      }
      setIsModalOpen(false);
      reset();
    } catch (err) {
      error('Failed to save skill');
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout title="Skills" isAdmin>
      <div className="space-y-6">
        <div className="flex justify-end">
          <Button icon={Plus} onClick={openAddModal}>
            Add Skill
          </Button>
        </div>

        {skills.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {categories.map(category => {
              const categorySkills = groupedSkills[category.value];
              if (categorySkills.length === 0) return null;

              return (
                <Card key={category.value}>
                  <div className="flex items-center gap-2 mb-4">
                    <Badge variant="primary">{category.label}</Badge>
                    <span className="text-sm text-text-secondary">
                      {categorySkills.length} skill{categorySkills.length !== 1 ? 's' : ''}
                    </span>
                  </div>
                  <div className="space-y-4">
                    {categorySkills.map(skill => (
                      <div key={skill.id} className="group">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium">{skill.name}</span>
                          <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button
                              onClick={() => openEditModal(skill)}
                              className="p-1.5 rounded-lg hover:bg-white/10 transition-colors"
                            >
                              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                              </svg>
                            </button>
                            <button
                              onClick={() => {
                                setSelectedSkill(skill);
                                setIsDeleteModalOpen(true);
                              }}
                              className="p-1.5 rounded-lg hover:bg-error/20 text-error transition-colors"
                            >
                              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                            </button>
                          </div>
                        </div>
                        <Progress value={skill.proficiency} showValue={false} />
                      </div>
                    ))}
                  </div>
                </Card>
              );
            })}
          </div>
        ) : (
          <Card className="flex flex-col items-center justify-center py-16">
            <Code2 className="w-16 h-16 text-text-secondary opacity-50 mb-4" />
            <h3 className="text-lg font-semibold mb-2">No skills added</h3>
            <p className="text-text-secondary mb-4">Add your technical skills to showcase your expertise</p>
            <Button icon={Plus} onClick={openAddModal}>
              Add Skill
            </Button>
          </Card>
        )}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={selectedSkill ? 'Edit Skill' : 'Add New Skill'}
        size="md"
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label="Skill Name"
            placeholder="e.g., React, Python, Figma"
            error={errors.name?.message}
            {...register('name', { required: 'Skill name is required' })}
          />

          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-text-secondary">Category</label>
            <select
              {...register('category')}
              className="w-full px-4 py-2.5 rounded-lg bg-surface border border-white/10 text-text-primary focus:outline-none focus:border-primary"
            >
              {categories.map(cat => (
                <option key={cat.value} value={cat.value}>{cat.label}</option>
              ))}
            </select>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between">
              <label className="block text-sm font-medium text-text-secondary">Proficiency</label>
              <span className="text-sm font-medium">{proficiency}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              step="5"
              {...register('proficiency', { valueAsNumber: true })}
              className="w-full accent-primary"
            />
            <div className="flex justify-between text-xs text-text-secondary">
              <span>Beginner</span>
              <span>Intermediate</span>
              <span>Expert</span>
            </div>
          </div>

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
              {selectedSkill ? 'Update' : 'Create'}
            </Button>
          </div>
        </form>
      </Modal>

      <ConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setSelectedSkill(null);
        }}
        onConfirm={handleDelete}
        title="Delete Skill"
        message="Are you sure you want to delete this skill?"
        confirmText="Delete"
        variant="danger"
      />
    </DashboardLayout>
  );
};
