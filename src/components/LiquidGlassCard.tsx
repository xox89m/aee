import React, { useRef } from 'react';

interface LiquidGlassCardProps {
  children: React.ReactNode;
  className?: string;
  interactive?: boolean;
  as?: 'section' | 'article' | 'div';
  ariaLabel?: string;
  testId?: string;
}

export function LiquidGlassCard({
  children,
  className = '',
  interactive = true,
  as: Tag = 'section',
  ariaLabel,
  testId,
}: LiquidGlassCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty('--mouse-x', `${x}px`);
    el.style.setProperty('--mouse-y', `${y}px`);
    el.style.setProperty('--sheen-opacity', '1');
  };

  const handlePointerLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--sheen-opacity', '0');
  };

  return (
    <Tag
      ref={cardRef as React.RefObject<never>}
      aria-label={ariaLabel}
      data-testid={testId}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`liquid-glass ${interactive ? 'liquid-glass-interactive' : ''} ${className}`}
    >
      <div className="liquid-glass-rim-glow" aria-hidden="true" />
      <div className="relative z-10 h-full">{children}</div>
    </Tag>
  );
}
