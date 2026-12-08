import { useState } from 'react';
import type { PortraitSlot } from '../../types/world';

interface ModularPortraitProps {
  slot: PortraitSlot;
  variant?: 'hero' | 'editorial';
  priority?: boolean;
  metaRight?: string;
}

/**
 * Modular portrait container controlled entirely by `worldConfig.profile.media`.
 * Setting `slot.enabled = false` or clearing `slot.src` cleanly omits the portrait without broken layouts.
 */
export function ModularPortrait({
  slot,
  variant = 'hero',
  priority = false,
  metaRight,
}: ModularPortraitProps) {
  const [failed, setFailed] = useState(false);

  if (!slot.enabled || !slot.src || failed) {
    return null;
  }

  return (
    <div
      className={`modular-portrait ${variant === 'editorial' ? 'is-editorial about-portrait-reveal' : 'is-hero'}`}
      data-cursor="NIKKSS"
    >
      <div className="modular-portrait-frame">
        <img
          src={slot.src}
          alt={slot.alt}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
          onError={() => setFailed(true)}
        />
      </div>
      <div className="modular-portrait-bar">
        <span className="font-mono">{slot.label}</span>
        {metaRight ? <span className="font-mono is-accent">{metaRight}</span> : null}
      </div>
    </div>
  );
}
