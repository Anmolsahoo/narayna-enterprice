import React from 'react';

interface BrandLogoProps {
  variant?: 'default' | 'light';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ variant = 'default' }) => {
  const isLight = variant === 'light';

  return (
    <div
      className={`brand-logo-wrap ${isLight ? 'brand-logo-wrap-light' : ''}`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        overflow: 'hidden',
        borderRadius: isLight ? 12 : 8,
        backgroundColor: isLight ? '#ffffff' : 'transparent',
        padding: isLight ? '4px 8px' : 0,
      }}
    >
      <img
        src="/images/logo.webp"
        alt="Narayan Enterprises"
        className="brand-logo-img"
        width={68}
        height={68}
        decoding="sync"
        style={{
          mixBlendMode: isLight ? 'normal' : 'multiply',
          display: 'block',
        }}
      />
    </div>
  );
};
