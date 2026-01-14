import { useRef, useEffect } from 'react';
import gsap from 'gsap';

interface FogLayerProps {
  className?: string;
}

const FogLayer = ({ className = '' }: FogLayerProps) => {
  const fog1Ref = useRef<HTMLDivElement>(null);
  const fog2Ref = useRef<HTMLDivElement>(null);
  const fog3Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Fog layer 1 - slow drift left
      gsap.to(fog1Ref.current, {
        x: '-15%',
        duration: 20,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Fog layer 2 - slow drift right
      gsap.to(fog2Ref.current, {
        x: '20%',
        duration: 25,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Fog layer 3 - vertical subtle movement
      gsap.to(fog3Ref.current, {
        y: '-10%',
        duration: 15,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {/* Fog layer 1 */}
      <div
        ref={fog1Ref}
        className="absolute inset-0 opacity-30"
        style={{
          background: `
            radial-gradient(ellipse 100% 50% at 20% 50%, 
              hsla(0, 0%, 100%, 0.08) 0%, 
              transparent 70%
            )
          `,
          transform: 'translateX(10%)',
        }}
      />

      {/* Fog layer 2 */}
      <div
        ref={fog2Ref}
        className="absolute inset-0 opacity-20"
        style={{
          background: `
            radial-gradient(ellipse 80% 40% at 80% 60%, 
              hsla(43, 30%, 50%, 0.1) 0%, 
              transparent 70%
            )
          `,
          transform: 'translateX(-10%)',
        }}
      />

      {/* Fog layer 3 - bottom mist */}
      <div
        ref={fog3Ref}
        className="absolute inset-x-0 bottom-0 h-1/2 opacity-40"
        style={{
          background: `
            linear-gradient(
              to top,
              hsla(0, 0%, 4%, 0.9) 0%,
              hsla(0, 0%, 4%, 0.5) 30%,
              transparent 100%
            )
          `,
        }}
      />

      {/* Particle dust effect */}
      <div className="absolute inset-0 opacity-10 animate-subtle-pulse">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              radial-gradient(circle at 20% 30%, hsla(43, 56%, 58%, 0.3) 1px, transparent 1px),
              radial-gradient(circle at 80% 70%, hsla(43, 56%, 58%, 0.2) 1px, transparent 1px),
              radial-gradient(circle at 50% 50%, hsla(43, 56%, 58%, 0.2) 1px, transparent 1px)
            `,
            backgroundSize: '200px 200px, 300px 300px, 150px 150px',
          }}
        />
      </div>
    </div>
  );
};

export default FogLayer;
