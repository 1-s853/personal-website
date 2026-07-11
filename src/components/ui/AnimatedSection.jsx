import { motion, useReducedMotion } from 'framer-motion';

const directionOffsetMap = {
  up: { x: 0, y: 24 },
  left: { x: 24, y: 0 },
  right: { x: -24, y: 0 },
};

function AnimatedSection({
  as: Component = 'section',
  children,
  className = '',
  direction = 'up',
  delay = 0,
  once = true,
  stagger = false,
  ...props
}) {
  const prefersReducedMotion = useReducedMotion();
  const offset = directionOffsetMap[direction] ?? directionOffsetMap.up;

  if (prefersReducedMotion) {
    return (
      <Component className={className} {...props}>
        {children}
      </Component>
    );
  }

  const MotionComponent = motion.create(Component);

  return (
    <MotionComponent
      className={className}
      initial={{ opacity: 0, x: offset.x, y: offset.y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once, amount: "some" }}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      variants={
        stagger
          ? {
              visible: {
                transition: {
                  staggerChildren: 0.08,
                },
              },
            }
          : undefined
      }
      {...props}
    >
      {children}
    </MotionComponent>
  );
}

export default AnimatedSection;
