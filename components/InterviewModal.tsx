'use client';

import { X, Mail, Copy, Check } from 'lucide-react';
import { useState } from 'react';

interface InterviewModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const InterviewModal: React.FC<InterviewModalProps> = ({ isOpen, onClose }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedSubject, setCopiedSubject] = useState(false);

  const email = 'Mojie_yc@outlook.com';
  const subject = '外汇交易员沟通';

  const copyToClipboard = async (text: string, type: 'email' | 'subject') => {
    try {
      await navigator.clipboard.writeText(text);
      if (type === 'email') {
        setCopiedEmail(true);
        setTimeout(() => setCopiedEmail(false), 2000);
      } else {
        setCopiedSubject(true);
        setTimeout(() => setCopiedSubject(false), 2000);
      }
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const openEmailClient = () => {
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}`;
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      {/* Modal */}
      <div className="relative glass rounded-2xl p-8 max-w-md w-full animate-in fade-in duration-300">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-dark-lighter rounded-lg transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Icon */}
        <div className="w-16 h-16 bg-gradient-to-r from-accent-blue to-accent-purple rounded-full flex items-center justify-center mx-auto mb-6">
          <Mail className="w-8 h-8" />
        </div>

        {/* Title */}
        <h2 className="text-2xl font-bold text-center mb-2">外汇交易员面试</h2>
        <p className="text-gray-400 text-center mb-6">
          请发送您的简历到以下邮箱,我们会尽快与您联系
        </p>

        {/* Email Address */}
        <div className="space-y-4">
          <div>
            <label className="text-sm text-gray-400 mb-2 block">邮箱地址：</label>
            <div className="flex items-center gap-2">
              <div className="flex-1 glass p-3 rounded-lg font-mono text-accent-blue">
                {email}
              </div>
              <button
                onClick={() => copyToClipboard(email, 'email')}
                className="p-3 glass-hover rounded-lg transition-all"
                aria-label="Copy email"
              >
                {copiedEmail ? (
                  <Check className="w-5 h-5 text-accent-green" />
                ) : (
                  <Copy className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>

          {/* Email Subject */}
          <div>
            <label className="text-sm text-gray-400 mb-2 block">邮件主题：</label>
            <div className="flex items-center gap-2">
              <div className="flex-1 glass p-3 rounded-lg">
                {subject}
              </div>
              <button
                onClick={() => copyToClipboard(subject, 'subject')}
                className="p-3 glass-hover rounded-lg transition-all"
                aria-label="Copy subject"
              >
                {copiedSubject ? (
                  <Check className="w-5 h-5 text-accent-green" />
                ) : (
                  <Copy className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Tip */}
        <div className="mt-6 p-4 bg-dark-lighter rounded-lg border border-dark-border">
          <p className="text-sm text-gray-400">
            <strong className="text-white">提示：</strong>
            请在邮件中包含您的基本信息、教育背景、以及为什么想成为外汇交易员。
          </p>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex gap-3">
          <button
            onClick={openEmailClient}
            className="flex-1 px-6 py-3 bg-gradient-to-r from-accent-blue to-accent-purple rounded-lg font-semibold hover:shadow-lg hover:shadow-accent-blue/50 transition-all"
          >
            打开邮件客户端
          </button>
          <button
            onClick={onClose}
            className="px-6 py-3 glass-hover rounded-lg font-semibold transition-all"
          >
            关闭
          </button>
        </div>
      </div>
    </div>
  );
};

export default InterviewModal;
