import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Trash2, Clock, CheckCircle } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Modal, ConfirmModal } from '../../components/common/Modal';
import { Badge } from '../../components/common/UI';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { markMessageRead, deleteMessage } from '../../firebase/firestore';

export const AdminMessages = () => {
  const { user, userData } = useAuth();
  const { success, error } = useToast();
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [filter, setFilter] = useState('all');

  const messages = userData?.messages || [];

  const filteredMessages = messages.filter(msg => {
    if (filter === 'unread') return !msg.read;
    if (filter === 'read') return msg.read;
    return true;
  });

  const unreadCount = messages.filter(m => !m.read).length;

  const handleMarkRead = async (message) => {
    try {
      await markMessageRead(user.uid, message.id);
      success('Message marked as read');
    } catch (err) {
      error('Failed to update message');
    }
  };

  const handleDelete = async () => {
    if (!selectedMessage) return;
    try {
      await deleteMessage(user.uid, selectedMessage.id);
      success('Message deleted successfully');
    } catch (err) {
      error('Failed to delete message');
    }
    setSelectedMessage(null);
  };

  const viewMessage = (message) => {
    setSelectedMessage(message);
    if (!message.read) {
      markMessageRead(user.uid, message.id);
    }
    setIsViewModalOpen(true);
  };

  return (
    <DashboardLayout title="Messages" isAdmin>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row gap-4 justify-between">
          <div className="flex gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === 'all'
                  ? 'bg-primary text-white'
                  : 'bg-surface text-text-secondary hover:text-text-primary'
              }`}
            >
              All ({messages.length})
            </button>
            <button
              onClick={() => setFilter('unread')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === 'unread'
                  ? 'bg-primary text-white'
                  : 'bg-surface text-text-secondary hover:text-text-primary'
              }`}
            >
              Unread ({unreadCount})
            </button>
            <button
              onClick={() => setFilter('read')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === 'read'
                  ? 'bg-primary text-white'
                  : 'bg-surface text-text-secondary hover:text-text-primary'
              }`}
            >
              Read ({messages.length - unreadCount})
            </button>
          </div>
        </div>

        {filteredMessages.length > 0 ? (
          <div className="space-y-3">
            {filteredMessages.map((message, index) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card
                  hover
                  className={`cursor-pointer transition-colors ${
                    !message.read ? 'border-l-4 border-l-primary' : ''
                  }`}
                  onClick={() => viewMessage(message)}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className={`font-semibold truncate ${
                          !message.read ? 'text-text-primary' : 'text-text-secondary'
                        }`}>
                          {message.from}
                        </h3>
                        {!message.read && (
                          <Badge variant="primary" size="sm">New</Badge>
                        )}
                      </div>
                      <p className="text-sm text-text-secondary truncate">{message.subject}</p>
                      <p className="text-xs text-text-secondary/70 mt-1 line-clamp-1">
                        {message.body}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-text-secondary hidden sm:block">
                        {formatDistanceToNow(new Date(message.createdAt), { addSuffix: true })}
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedMessage(message);
                          setIsDeleteModalOpen(true);
                        }}
                        className="p-2 rounded-lg hover:bg-error/20 text-error transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        ) : (
          <Card className="flex flex-col items-center justify-center py-16">
            <Mail className="w-16 h-16 text-text-secondary opacity-50 mb-4" />
            <h3 className="text-lg font-semibold mb-2">
              {filter === 'unread' ? 'No unread messages' : 'No messages yet'}
            </h3>
            <p className="text-text-secondary text-center">
              {filter === 'unread'
                ? 'All caught up! No unread messages.'
                : 'Messages from visitors will appear here'
              }
            </p>
          </Card>
        )}
      </div>

      <Modal
        isOpen={isViewModalOpen}
        onClose={() => setIsViewModalOpen(false)}
        title="Message Details"
        size="lg"
      >
        {selectedMessage && (
          <div className="space-y-4">
            <div className="flex items-start justify-between pb-4 border-b border-white/10">
              <div>
                <h3 className="font-semibold text-lg">{selectedMessage.from}</h3>
                <p className="text-sm text-text-secondary">{selectedMessage.email}</p>
              </div>
              <div className="flex items-center gap-2 text-sm text-text-secondary">
                <Clock className="w-4 h-4" />
                {formatDistanceToNow(new Date(selectedMessage.createdAt), { addSuffix: true })}
              </div>
            </div>

            <div>
              <p className="text-sm text-text-secondary mb-1">Subject</p>
              <p className="font-medium">{selectedMessage.subject}</p>
            </div>

            <div>
              <p className="text-sm text-text-secondary mb-1">Message</p>
              <p className="text-text-primary whitespace-pre-wrap">{selectedMessage.body}</p>
            </div>

            <div className="flex gap-3 pt-4">
              {!selectedMessage.read ? (
                <Button
                  variant="outline"
                  icon={CheckCircle}
                  onClick={() => {
                    handleMarkRead(selectedMessage);
                    setIsViewModalOpen(false);
                  }}
                >
                  Mark as Read
                </Button>
              ) : null}
              <Button
                variant="ghost"
                onClick={() => setIsViewModalOpen(false)}
              >
                Close
              </Button>
            </div>
          </div>
        )}
      </Modal>

      <ConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setSelectedMessage(null);
        }}
        onConfirm={handleDelete}
        title="Delete Message"
        message="Are you sure you want to delete this message? This action cannot be undone."
        confirmText="Delete"
        variant="danger"
      />
    </DashboardLayout>
  );
};
