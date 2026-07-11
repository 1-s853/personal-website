import { Mail, MessageCircle, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import AnimatedSection from '../components/ui/AnimatedSection';
import SectionTitle from '../components/ui/SectionTitle';
import GlassCard from '../components/ui/GlassCard';
import { profile } from '../data/profile';

function ContactPage() {
  return (
    <div className="contact-page-wrapper">
      <div className="contact-page-bg" />
      <AnimatedSection className="page page--contact" style={{ paddingTop: '2rem' }}>
        <SectionTitle
          eyebrow="联系"
          heading="来聊聊"
          description="有想说的就直接发邮件，或者在 B站 私信我"
        />

        <div style={{ display: 'grid', gap: '1.25rem', maxWidth: '600px', margin: '0 auto' }}>
          {/* 邮箱 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <GlassCard style={{ padding: '1.75rem', textAlign: 'center' }}>
              <Mail size={32} style={{ color: 'var(--accent)', marginBottom: '0.75rem' }} />
              <h3 style={{ margin: '0 0 0.5rem', fontFamily: 'Space Grotesk, sans-serif', fontSize: '1.2rem' }}>
                邮件联系
              </h3>
              <p style={{ margin: '0 0 1rem', color: 'var(--fg-muted)', fontSize: '0.9rem' }}>
                看到后会尽快回复
              </p>
              <a className="button button--primary" href={`mailto:${profile.email}`}>
                <Mail size={16} />
                {profile.email}
              </a>
            </GlassCard>
          </motion.div>

          {/* 社交 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <GlassCard style={{ padding: '1.75rem', textAlign: 'center' }}>
              <MessageCircle size={32} style={{ color: 'var(--accent)', marginBottom: '0.75rem' }} />
              <h3 style={{ margin: '0 0 0.5rem', fontFamily: 'Space Grotesk, sans-serif', fontSize: '1.2rem' }}>
                其他方式
              </h3>
              <p style={{ margin: '0 0 1rem', color: 'var(--fg-muted)', fontSize: '0.9rem' }}>
                也欢迎在 B站 私信或 GitHub 提 Issue
              </p>
              <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                {profile.socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="button button--secondary"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </GlassCard>
          </motion.div>

          {/* 位置 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <GlassCard style={{ padding: '1.75rem', textAlign: 'center' }}>
              <MapPin size={32} style={{ color: 'var(--accent)', marginBottom: '0.75rem' }} />
              <h3 style={{ margin: '0 0 0.5rem', fontFamily: 'Space Grotesk, sans-serif', fontSize: '1.2rem' }}>
                所在地
              </h3>
              <p style={{ margin: 0, color: 'var(--fg-muted)', fontSize: '0.9rem' }}>
                {profile.location}
              </p>
            </GlassCard>
          </motion.div>
        </div>
      </AnimatedSection>
    </div>
  );
}

export default ContactPage;
