import { ArrowRight, Download } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { profile } from '../../data/profile';
import Typewriter from '../ui/Typewriter';
import ShaderBackground from './ShaderBackground';

const heroRoles = ['写代码的人', '喜欢界面的人', '长期折腾者'];

function HeroSection({ userName }) {
  const prefersReducedMotion = useReducedMotion();

  const greeting = userName ? `${profile.heroBadge} ${userName}` : profile.heroBadge;

  const content = (
    <>
      <p className="hero__eyebrow">{greeting}</p>
      <h1 className="hero__title">{profile.name}</h1>
      <p className="hero__subtitle">
        <Typewriter words={heroRoles} />
      </p>
      <p className="hero__description">{profile.shortIntro}</p>
      <div className="hero__actions">
        <Link className="button button--primary" to={profile.cta.primary.href}>
          {profile.cta.primary.label}
          <ArrowRight size={18} />
        </Link>
        {profile.resumeLink && profile.resumeLink !== '#' && (
          <a
            className="button button--ghost"
            href={profile.resumeLink}
            target="_blank"
            rel="noreferrer"
          >
            <Download size={18} />
            下载简历
          </a>
        )}
        <a className="button button--secondary" href="#contact">
          {profile.cta.secondary.label}
        </a>
      </div>
    </>
  );

  return (
    <section className="hero-section">
      <ShaderBackground />
      <div className="hero-section__inner">
        {prefersReducedMotion ? (
          <div className="hero">{content}</div>
        ) : (
          <motion.div
            className="hero"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            {content}
          </motion.div>
        )}
      </div>
    </section>
  );
}

export default HeroSection;
