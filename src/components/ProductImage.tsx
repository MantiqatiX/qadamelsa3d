import { useState } from 'react';
import { Package } from 'lucide-react';
import { ProductImageConfig } from '../types/store';
import { resolveAssetUrl } from '../utils/assetUrl';

interface ProductImageProps {
  image: ProductImageConfig;
  code: string;
  className?: string;
  hoverZoom?: boolean;
  paddingClass?: string;
}

export function ProductImage({
  image,
  code,
  className = '',
  hoverZoom = true,
  paddingClass = 'p-3',
}: ProductImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !image.src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#F8F8F6] text-[#4B5563] p-6 text-center ${className}`}
      >
        <Package className="w-8 h-8 mb-2 text-[#9CA3AF]" strokeWidth={1.5} />
        <span className="font-mono text-xs tracking-wide text-[#6B7280] tabular-nums">
          {code}
        </span>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-white flex items-center justify-center ${paddingClass} ${className}`}
    >
      <img
        src={resolveAssetUrl(image.src)}
        alt={image.alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setFailed(true)}
        className={`w-full h-full object-contain drop-shadow-[0_6px_14px_rgba(19,25,33,0.08)] transition-transform duration-300 ease-out ${
          hoverZoom ? 'group-hover:scale-[1.04]' : ''
        }`}
      />
    </div>
  );
}
