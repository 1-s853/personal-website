import { memo, useEffect, useRef, useMemo, useState } from 'react';

// 动态加载 THREE 和 Vanta，不阻塞首屏
let THREE = null;
let vantaLoaded = false;
const loadVanta = async () => {
  if (!vantaLoaded) {
    THREE = await import('three');
    await import('vanta/dist/vanta.net.min');
    vantaLoaded = true;
  }
};

function VantaBackground({ children, className = '', ...options }) {
  const containerRef = useRef(null);
  const effectRef = useRef(null);
  const hasInit = useRef(false);
  const [ready, setReady] = useState(false);

  const style = useMemo(() => ({ width: '100%', height: '100%' }), []);

  useEffect(() => {
    loadVanta().then(() => setReady(true));
  }, []);

  useEffect(() => {
    if (!ready || hasInit.current || !containerRef.current || !window.VANTA?.NET) return;
    hasInit.current = true;

    const vantaEffect = window.VANTA.NET({
      el: containerRef.current,
      THREE,
      mouseControls: true,
      touchControls: true,
      gyroControls: false,
      minHeight: 200.0,
      minWidth: 200.0,
      scale: 1.0,
      scaleMobile: 1.0,
      color: 0x8b5cf6,
      backgroundColor: 0x050510,
      points: 14.0,
      maxDistance: 20.0,
      spacing: 16.0,
      ...options,
    });
    effectRef.current = vantaEffect;

    return () => {
      if (effectRef.current) {
        effectRef.current.destroy();
        effectRef.current = null;
        hasInit.current = false;
      }
    };
  }, [ready]);

  return (
    <div ref={containerRef} className={className} style={style}>
      {children}
    </div>
  );
}

export default memo(VantaBackground, () => true);
