import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { profile } from '../../data/profile';
import Typewriter from '../ui/Typewriter';
import ShaderBackground from './ShaderBackground';

const heroRoles = ['一个在学计算机的大学生', '喜欢折腾各种技术', '前端和AI都在摸索中'];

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
        <a className="button button--secondary" href="#contact">
          {profile.cta.secondary.label}
        </a>
      </div>
    </>
  );

  return (
    <section className="hero-section">
      <div className="hero-bg-full" />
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
