import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<BrandLogoProps['size']>, string> = {
  sm: 'w-7 h-[19px] rounded-sm',
  md: 'w-10 h-[27px] rounded-md',
  lg: 'w-14 h-[38px] rounded-lg',
};

/**
 * Reusable ArthaPatha AZ brand mark using the uploaded logo asset.
 * Tightly framed to center the geometric AZ emblem with balanced padding.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({ size = 'md', className = '' }) => (
  <span
    className={`relative inline-block shrink-0 overflow-hidden bg-[#E6E6E6] border border-[#CFE0F0] dark:border-[#2E4263] select-none ${SIZE_CLASSES[size]} ${className}`}
  >
    <img
      src="/assets/aistudio/image_8cc4c397.png"
      alt="ArthaPatha AZ logo"
      loading="eager"
      decoding="async"
      className="pointer-events-none absolute max-w-none w-[178%] h-auto left-1/2 top-1/2 -translate-x-[50.5%] -translate-y-[49%]"
    />
  </span>
);
