import { Mail } from 'lucide-react';
import AnimatedSection from '../ui/AnimatedSection';
import GlassCard from '../ui/GlassCard';
import { profile } from '../../data/profile';

function ContactSection() {
  return (
    <AnimatedSection className="home-grid__contact" id="contact">
      <GlassCard style={{ padding: '2rem', textAlign: 'center' }}>
        <Mail size={28} style={{ color: 'var(--accent)', marginBottom: '0.75rem' }} />
        <h3 style={{ margin: '0 0 0.5rem', fontFamily: 'Space Grotesk, sans-serif' }}>
          来聊聊
        </h3>
        <p style={{ margin: 0, color: 'var(--fg-muted)', fontSize: '0.95rem', marginBottom: '1.25rem' }}>
          有想说的就直接发邮件吧
        </p>
        <a
          className="button button--primary"
          href={`mailto:${profile.email}`}
        >
          <Mail size={16} />
          {profile.email}
        </a>
      </GlassCard>
    </AnimatedSection>
  );
}

export default ContactSection;
