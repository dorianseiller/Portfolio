import { useEffect, useRef, useState, type ReactNode, type CSSProperties } from 'react';

interface ScrollRevealItemProps {
  children: ReactNode;
  direction?: 'left' | 'right' | 'bottom' | 'flip';
  delay?: number;
  className?: string;
  style?: CSSProperties;
}

export default function ScrollRevealItem({
  children,
  direction = 'bottom',
  delay = 0,
  className = '',
  style = {},
}: ScrollRevealItemProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Passe à true quand l'élément entre dans l'écran, et repasse à false dès qu'il en sort complètement
        setInView(entry.isIntersecting);
      },
      {
        threshold: 0.08, // Déclenche dès que 8 % de la carte est visible (et réinitialise à 0 %)
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`scroll-repeat from-${direction} ${inView ? 'is-in-view' : ''} ${className}`}
      style={{
        transitionDelay: inView ? `${delay}ms` : '0ms', // Aucun délai à la sortie pour réinitialiser instantanément
        ...style,
      }}
    >
      {children}
    </div>
  );
}