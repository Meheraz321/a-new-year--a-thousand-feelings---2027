import { FormEvent, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RotateCcw, Save, X } from 'lucide-react';
import { NewYearConfig, newYearConfig } from '../config/newYearConfig';

interface PersonalizeDrawerProps {
  isOpen: boolean;
  config: NewYearConfig;
  onClose: () => void;
  onSave: (updated: NewYearConfig) => void;
  onReset: () => void;
}

export function PersonalizeDrawer({
  isOpen,
  config,
  onClose,
  onSave,
  onReset,
}: PersonalizeDrawerProps) {
  const [form, setForm] = useState<NewYearConfig>(config);

  useEffect(() => {
    setForm(config);
  }, [config, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSave({
      ...form,
      specialPersonName: form.specialPersonName.trim() || newYearConfig.specialPersonName,
      nickname: form.nickname.trim() || newYearConfig.nickname,
      senderName: form.senderName.trim() || newYearConfig.senderName,
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="personalize-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex justify-end bg-[#05040A]/75 backdrop-blur-sm"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="personalize-title"
            className="w-full max-w-md h-[100dvh] flex flex-col border-l border-[#D6B477]/22 bg-[#100D1E] shadow-2xl"
          >
            <div className="safe-top-pad shrink-0 px-5 sm:px-7 pt-5 pb-4 border-b border-[#D6B477]/16 flex items-center justify-between gap-4 bg-[#100D1E]">
              <div className="min-w-0">
                <h2 id="personalize-title" className="font-display text-2xl text-[#FFF5EB] truncate">
                  Personalize Dedication
                </h2>
                <p className="text-xs text-[#C8B9AE]/80 mt-0.5">
                  Saved privately in this browser
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close personalization panel"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#FFF5EB]/18 text-[#C8B9AE] hover:text-[#FFF5EB] hover:border-[#D6B477] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col flex-1 min-h-0">
              <div className="flex-1 overflow-y-auto px-5 sm:px-7 py-5 space-y-5">
                <div>
                  <label
                    htmlFor="cfg-special-name"
                    className="block text-xs text-[#D6B477] mb-1.5"
                  >
                    Special Person’s Name
                  </label>
                  <input
                    id="cfg-special-name"
                    type="text"
                    value={form.specialPersonName}
                    onChange={(e) => setForm({ ...form, specialPersonName: e.target.value })}
                    className="w-full rounded-xl border border-[#D6B477]/24 bg-[#18132B] px-4 py-2.5 text-base sm:text-sm text-[#FFF5EB] placeholder:text-[#C8B9AE]/40 focus:outline-none focus:border-[#D6B477]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="cfg-nickname"
                      className="block text-xs text-[#D6B477] mb-1.5"
                    >
                      Nickname
                    </label>
                    <input
                      id="cfg-nickname"
                      type="text"
                      value={form.nickname}
                      onChange={(e) => setForm({ ...form, nickname: e.target.value })}
                      className="w-full rounded-xl border border-[#D6B477]/24 bg-[#18132B] px-4 py-2.5 text-base sm:text-sm text-[#FFF5EB] focus:outline-none focus:border-[#D6B477]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="cfg-anniversary"
                      className="block text-xs text-[#D6B477] mb-1.5"
                    >
                      Special Date (Optional)
                    </label>
                    <input
                      id="cfg-anniversary"
                      type="text"
                      placeholder="e.g. 14 Feb 2025"
                      value={form.anniversaryDate}
                      onChange={(e) => setForm({ ...form, anniversaryDate: e.target.value })}
                      className="w-full rounded-xl border border-[#D6B477]/24 bg-[#18132B] px-4 py-2.5 text-base sm:text-sm text-[#FFF5EB] placeholder:text-[#C8B9AE]/40 focus:outline-none focus:border-[#D6B477]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="cfg-sender"
                    className="block text-xs text-[#D6B477] mb-1.5"
                  >
                    Your Name (Sender)
                  </label>
                  <input
                    id="cfg-sender"
                    type="text"
                    value={form.senderName}
                    onChange={(e) => setForm({ ...form, senderName: e.target.value })}
                    className="w-full rounded-xl border border-[#D6B477]/24 bg-[#18132B] px-4 py-2.5 text-base sm:text-sm text-[#FFF5EB] focus:outline-none focus:border-[#D6B477]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="cfg-letter"
                    className="block text-xs text-[#D6B477] mb-1.5"
                  >
                    Heartfelt Letter
                  </label>
                  <textarea
                    id="cfg-letter"
                    rows={6}
                    value={form.loveLetter}
                    onChange={(e) => setForm({ ...form, loveLetter: e.target.value })}
                    className="w-full rounded-xl border border-[#D6B477]/24 bg-[#18132B] px-4 py-2.5 text-base sm:text-sm font-bangla leading-relaxed text-[#FFF5EB] focus:outline-none focus:border-[#D6B477]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="cfg-secret"
                    className="block text-xs text-[#D6B477] mb-1.5"
                  >
                    Secret Envelope Message
                  </label>
                  <textarea
                    id="cfg-secret"
                    rows={4}
                    value={form.secretMessage}
                    onChange={(e) => setForm({ ...form, secretMessage: e.target.value })}
                    className="w-full rounded-xl border border-[#D6B477]/24 bg-[#18132B] px-4 py-2.5 text-base sm:text-sm font-bangla leading-relaxed text-[#FFF5EB] focus:outline-none focus:border-[#D6B477]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="cfg-final"
                    className="block text-xs text-[#D6B477] mb-1.5"
                  >
                    Final Midnight Message
                  </label>
                  <textarea
                    id="cfg-final"
                    rows={5}
                    value={form.finalMessage}
                    onChange={(e) => setForm({ ...form, finalMessage: e.target.value })}
                    className="w-full rounded-xl border border-[#D6B477]/24 bg-[#18132B] px-4 py-2.5 text-base sm:text-sm font-bangla leading-relaxed text-[#FFF5EB] focus:outline-none focus:border-[#D6B477]"
                  />
                </div>
              </div>

              <div className="safe-bottom-pad shrink-0 px-5 sm:px-7 pt-4 border-t border-[#D6B477]/16 bg-[#100D1E] flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={onReset}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#FFF5EB]/20 min-h-[44px] px-4 py-2 text-xs text-[#C8B9AE] hover:text-[#FFF5EB] hover:border-[#D6B477]/50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset Default
                </button>

                <button
                  type="submit"
                  className="moon-glow-button inline-flex items-center justify-center gap-2 rounded-full min-h-[44px] px-6 py-2.5 text-sm font-medium text-[#FFF5EB] cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Save className="w-4 h-4 text-[#D6B477]" />
                  Save Changes
                </button>
              </div>
            </form>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
