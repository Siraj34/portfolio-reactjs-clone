import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Settings, User, Bell, Shield, Palette } from 'lucide-react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Input, Textarea } from '../../components/common/Input';
import { Avatar, Tabs } from '../../components/common/UI';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { updateUserProfile, updateSettings } from '../../firebase/firestore';
import { updateProfile } from 'firebase/auth';

export const AdminSettings = () => {
  const { user, userData } = useAuth();
  const { success, error } = useToast();
  const [activeTab, setActiveTab] = useState('profile');
  const [loading, setLoading] = useState(false);

  const { register: registerProfile, handleSubmit: handleProfileSubmit, formState: { errors: profileErrors } } = useForm();
  const { register: registerSettings, handleSubmit: handleSettingsSubmit } = useForm();

  const profile = userData?.profile || {};
  const settings = userData?.settings || {};

  const onProfileSubmit = async (data) => {
    setLoading(true);
    try {
      await updateUserProfile(user.uid, {
        name: data.name,
        bio: data.bio,
        avatar: data.avatar,
        social: {
          github: data.github || '',
          linkedin: data.linkedin || '',
          twitter: data.twitter || '',
          website: data.website || ''
        }
      });

      if (data.name !== user.displayName) {
        await updateProfile(user, { displayName: data.name });
      }

      success('Profile updated successfully');
    } catch (err) {
      error('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const onSettingsSubmit = async (data) => {
    setLoading(true);
    try {
      await updateSettings(user.uid, {
        theme: data.theme,
        notifications: data.notifications === 'true'
      });
      success('Settings updated successfully');
    } catch (err) {
      error('Failed to update settings');
    } finally {
      setLoading(false);
    }
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <DashboardLayout title="Settings" isAdmin>
      <div className="space-y-6">
        <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />

        {activeTab === 'profile' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card>
              <div className="flex items-center gap-4 mb-6 pb-6 border-b border-white/10">
                <Avatar
                  src={profile.avatar}
                  name={profile.name}
                  size="xl"
                />
                <div>
                  <h3 className="font-semibold text-lg">{profile.name || 'User'}</h3>
                  <p className="text-text-secondary">{user?.email}</p>
                </div>
              </div>

              <form onSubmit={handleProfileSubmit(onProfileSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Full Name"
                    placeholder="Your name"
                    defaultValue={profile.name}
                    error={profileErrors.name?.message}
                    {...registerProfile('name', { required: 'Name is required' })}
                  />
                  <Input
                    label="Avatar URL"
                    placeholder="https://example.com/avatar.jpg"
                    defaultValue={profile.avatar || ''}
                    {...registerProfile('avatar')}
                  />
                </div>

                <Textarea
                  label="Bio"
                  placeholder="Tell us about yourself..."
                  rows={4}
                  defaultValue={profile.bio || ''}
                  {...registerProfile('bio')}
                />

                <div className="space-y-4">
                  <h4 className="font-medium">Social Links</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      label="GitHub"
                      placeholder="https://github.com/username"
                      defaultValue={profile.social?.github || ''}
                      {...registerProfile('github')}
                    />
                    <Input
                      label="LinkedIn"
                      placeholder="https://linkedin.com/in/username"
                      defaultValue={profile.social?.linkedin || ''}
                      {...registerProfile('linkedin')}
                    />
                    <Input
                      label="Twitter"
                      placeholder="https://twitter.com/username"
                      defaultValue={profile.social?.twitter || ''}
                      {...registerProfile('twitter')}
                    />
                    <Input
                      label="Website"
                      placeholder="https://yoursite.com"
                      defaultValue={profile.social?.website || ''}
                      {...registerProfile('website')}
                    />
                  </div>
                </div>

                <div className="flex justify-end pt-4">
                  <Button type="submit" loading={loading}>
                    Save Changes
                  </Button>
                </div>
              </form>
            </Card>
          </motion.div>
        )}

        {activeTab === 'settings' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card>
              <div className="space-y-6">
                <div className="flex items-center gap-3 pb-4 border-b border-white/10">
                  <Palette className="w-5 h-5 text-primary" />
                  <h3 className="font-semibold">Appearance</h3>
                </div>

                <form onSubmit={handleSettingsSubmit(onSettingsSubmit)} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-2">Theme</label>
                    <select
                      {...registerSettings('theme')}
                      defaultValue={settings.theme || 'dark'}
                      className="w-full px-4 py-2.5 rounded-lg bg-surface border border-white/10 text-text-primary focus:outline-none focus:border-primary"
                    >
                      <option value="dark">Dark</option>
                      <option value="light">Light</option>
                      <option value="system">System</option>
                    </select>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Bell className="w-5 h-5 text-text-secondary" />
                      <div>
                        <p className="font-medium">Notifications</p>
                        <p className="text-sm text-text-secondary">Receive email notifications</p>
                      </div>
                    </div>
                    <select
                      {...registerSettings('notifications')}
                      defaultValue={settings.notifications ? 'true' : 'false'}
                      className="px-4 py-2 rounded-lg bg-surface border border-white/10 text-text-primary focus:outline-none focus:border-primary"
                    >
                      <option value="true">Enabled</option>
                      <option value="false">Disabled</option>
                    </select>
                  </div>

                  <div className="flex items-center gap-3 pb-4 border-b border-white/10">
                    <Shield className="w-5 h-5 text-primary" />
                    <h3 className="font-semibold">Account</h3>
                  </div>

                  <div className="space-y-2">
                    <p className="text-sm text-text-secondary">Account ID</p>
                    <p className="font-mono text-sm bg-surface p-3 rounded-lg">{user?.uid}</p>
                  </div>

                  <div className="space-y-2">
                    <p className="text-sm text-text-secondary">Email</p>
                    <p className="bg-surface p-3 rounded-lg">{user?.email}</p>
                  </div>

                  <div className="flex justify-end pt-4">
                    <Button type="submit" loading={loading}>
                      Save Settings
                    </Button>
                  </div>
                </form>
              </div>
            </Card>
          </motion.div>
        )}
      </div>
    </DashboardLayout>
  );
};
