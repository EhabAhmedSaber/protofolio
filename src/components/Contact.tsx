import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { PERSONAL_INFO } from '../data/portfolioData';
import { sounds } from '../utils/sound';
import confetti from 'canvas-confetti';
import { GithubIcon, LinkedinIcon } from './Icons';
import {
  Mail,
  Send,
  MessageCircle,
  Copy,
  Check,
  MapPin,
  Sparkles,
  PhoneCall
} from 'lucide-react';

export const Contact: React.FC = () => {
  const { t } = useLanguage();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formSent, setFormSent] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleCopyEmail = () => {
    sounds.playSuccess();
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sounds.playSuccess();
    setFormSent(true);

    // Blast celebratory confetti!
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });

    // Reset form after short delay
    setTimeout(() => {
      setFormData({ name: '', email: '', subject: '', message: '' });
      setFormSent(false);
    }, 4000);
  };

  const whatsappMessage = encodeURIComponent(
    `Hello Ehab, I came across your Flutter portfolio and would like to discuss an opportunity.`
  );
  const whatsappUrl = `${PERSONAL_INFO.whatsapp}?text=${whatsappMessage}`;

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/70 border border-cyan-500/30 text-cyan-400 text-xs font-semibold">
            <Mail size={14} />
            <span>{t('Get In Touch', 'تواصل معي مباشرة')}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {t("Let's Build Something Extraordinary Together", 'فلنصنع معاً تطبيقات استثنائية تفوق التوقعات')}
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            {t(
              'Looking for a Senior Flutter Engineer for a full-time role, architecture advisory, or high-velocity contract? Drop me a line anytime.',
              'هل تبحث عن مهندس فلاتر محترف لوظيفة دائمة، استشارات معمارية، أو عقود تطوير عالية الكفاءة؟ يسعدني التواصل معك دائماً.'
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Direct Communication Channels (Left 5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Direct Email Card */}
            <div className="p-6 rounded-3xl bg-[#0c101d] border border-white/10 hover:border-cyan-500/40 transition-all space-y-3 shadow-xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-2xl bg-cyan-600/20 text-cyan-400 border border-cyan-500/30">
                    <Mail size={20} />
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 font-semibold">{t('Direct Email', 'البريد الإلكتروني')}</span>
                    <div className="text-sm font-bold text-white break-all">{PERSONAL_INFO.email}</div>
                  </div>
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-cyan-400 border border-white/10 transition-colors"
                  title="Copy Email"
                >
                  {copiedEmail ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} />}
                </button>
              </div>
            </div>

            {/* Direct WhatsApp Card */}
            <div className="p-6 rounded-3xl bg-[#0c101d] border border-emerald-500/30 hover:border-emerald-500/60 transition-all space-y-3 shadow-xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-2xl bg-emerald-600/20 text-emerald-400 border border-emerald-500/30">
                    <MessageCircle size={20} />
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 font-semibold">{t('Direct WhatsApp', 'محادثة واتساب سريعة')}</span>
                    <div className="text-sm font-bold text-white font-mono">{PERSONAL_INFO.phoneFormatted}</div>
                  </div>
                </div>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => sounds.playPop()}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md shadow-emerald-600/30 transition-all flex items-center gap-1.5"
                >
                  <span>{t('Chat', 'مراسلة')}</span>
                  <span>→</span>
                </a>
              </div>
            </div>

            {/* Direct Phone Call Card */}
            <div className="p-6 rounded-3xl bg-[#0c101d] border border-cyan-500/30 hover:border-cyan-500/60 transition-all space-y-3 shadow-xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-2xl bg-cyan-600/20 text-cyan-400 border border-cyan-500/30">
                    <PhoneCall size={20} />
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 font-semibold">{t('Direct Phone / Call', 'اتصال هاتفي مباشر')}</span>
                    <div className="text-sm font-bold text-white font-mono">{PERSONAL_INFO.phoneFormatted}</div>
                  </div>
                </div>
                <a
                  href={`tel:${PERSONAL_INFO.phone}`}
                  onClick={() => sounds.playClick()}
                  className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold shadow-md shadow-cyan-600/30 transition-all flex items-center gap-1.5"
                >
                  <span>{t('Call', 'اتصال')}</span>
                  <span>→</span>
                </a>
              </div>
            </div>

            {/* Social Links Matrix */}
            <div className="p-6 rounded-3xl bg-[#0c101d] border border-white/10 space-y-4 shadow-xl">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block font-mono">
                {t('Social & Repositories', 'المستودعات والشبكات')}
              </span>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => sounds.playClick()}
                  className="p-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-white/5 hover:border-cyan-500/30 transition-all flex items-center gap-3 group"
                >
                  <GithubIcon size={18} className="text-slate-400 group-hover:text-cyan-400" />
                  <div className="text-left">
                    <div className="text-xs font-bold text-white">GitHub</div>
                    <div className="text-[10px] text-slate-400">@EhabAhmedSaber</div>
                  </div>
                </a>

                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => sounds.playClick()}
                  className="p-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-white/5 hover:border-cyan-500/30 transition-all flex items-center gap-3 group"
                >
                  <LinkedinIcon size={18} className="text-slate-400 group-hover:text-cyan-400" />
                  <div className="text-left">
                    <div className="text-xs font-bold text-white">LinkedIn</div>
                    <div className="text-[10px] text-slate-400">/in/ehabahmedsaber</div>
                  </div>
                </a>
              </div>
            </div>

            {/* Location Pill */}
            <div className="p-4 rounded-2xl bg-slate-900/60 border border-white/5 flex items-center gap-3 text-xs text-slate-300">
              <MapPin size={16} className="text-cyan-400 shrink-0" />
              <span>{t(PERSONAL_INFO.location, PERSONAL_INFO.locationAr)}</span>
            </div>

          </div>

          {/* Interactive Message Form (Right 7 cols) */}
          <div className="lg:col-span-7 bg-[#0c101d] rounded-3xl border border-white/10 p-6 sm:p-8 shadow-2xl relative">
            
            {formSent ? (
              <div className="py-12 text-center space-y-4 animate-fadeIn">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-400 mx-auto flex items-center justify-center">
                  <Check size={32} />
                </div>
                <h3 className="text-2xl font-bold text-white">
                  {t('Message Sent Successfully!', 'تم إرسال رسالتك بنجاح!')}
                </h3>
                <p className="text-sm text-slate-300 max-w-md mx-auto">
                  {t(
                    'Thank you for reaching out! I typically respond within a few hours.',
                    'شكراً لتواصلك! أحرص دائماً على الرد خلال ساعات قليلة.'
                  )}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-300">
                      {t('Your Name', 'الاسم الكريم')}
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Sarah Jenkins"
                      className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-white/10 text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-400 text-sm transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-300">
                      {t('Your Email', 'البريد الإلكتروني')}
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="sarah@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-white/10 text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-400 text-sm transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300">
                    {t('Subject / Inquiry Type', 'الموضوع / نوع الفرصة')}
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="e.g. Senior Flutter Role / High-Impact App Architecture"
                    className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-white/10 text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-400 text-sm transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300">
                    {t('Project Details or Message', 'تفاصيل المشروع أو الرسالة')}
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder={t(
                      'Describe your project requirements, timeline, or open role...',
                      'اكتب تفاصيل الفرصة، المتطلبات، أو الجدول الزمني للمشروع...'
                    )}
                    className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-white/10 text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-400 text-sm transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-sm shadow-xl shadow-cyan-600/30 transition-all flex items-center justify-center gap-2 transform active:scale-[0.99]"
                >
                  <Send size={16} />
                  <span>{t('Send Message Instantly', 'إرسال الرسالة الآن')}</span>
                </button>
              </form>
            )}

          </div>

        </div>
      </div>
    </section>
  );
};
