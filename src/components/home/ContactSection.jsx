import { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';
import AnimatedSection from '../ui/AnimatedSection';
import SectionTitle from '../ui/SectionTitle';
import GlassCard from '../ui/GlassCard';

function ContactSection() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    // 前端模拟提交，实际可接入 Formspree 等
    if (!form.name.trim() || !form.message.trim()) return;
    setSent(true);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <AnimatedSection className="home-grid__contact" id="contact">
      <SectionTitle
        eyebrow="联系"
        heading="Get In Touch"
        description="有合作意向或只是想聊聊天？欢迎留言。"
      />
      <GlassCard className="bento-card">
        {sent ? (
          <div className="contact-form__success">
            <CheckCircle size={48} strokeWidth={1.5} />
            <p style={{ marginTop: '1rem' }}>消息已发送，感谢你的联系！</p>
          </div>
        ) : (
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-form__row">
              <div className="contact-form__group">
                <label className="contact-form__label">姓名</label>
                <input
                  className="contact-form__input"
                  type="text"
                  placeholder="你的名字"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
              </div>
              <div className="contact-form__group">
                <label className="contact-form__label">邮箱</label>
                <input
                  className="contact-form__input"
                  type="email"
                  placeholder="your@email.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
            </div>
            <div className="contact-form__group">
              <label className="contact-form__label">消息</label>
              <textarea
                className="contact-form__textarea"
                placeholder="想说的话..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                required
              />
            </div>
            <button type="submit" className="button button--primary" style={{ alignSelf: 'flex-start' }}>
              <Send size={16} />
              发送消息
            </button>
          </form>
        )}
      </GlassCard>
    </AnimatedSection>
  );
}

export default ContactSection;
