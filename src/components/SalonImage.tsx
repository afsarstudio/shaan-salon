import { useState } from "react";
import { Scissors } from "lucide-react";

interface SalonImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: "eager" | "lazy";
  fetchPriority?: "high" | "low" | "auto";
}

export function SalonImage({
  src,
  alt,
  className = "w-full h-full object-cover",
  fallbackTitle,
  loading = "lazy",
  fetchPriority = "auto",
}: SalonImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#161411] via-[#101010] to-[#080808] text-[#A9A49A] ${className}`}
        role="img"
        aria-label={alt}
      >
        <Scissors className="w-7 h-7 text-[#DFBA73]/60 mb-2" strokeWidth={1.5} />
        {fallbackTitle && (
          <span className="text-xs tracking-wide text-center px-4 text-[#A9A49A]">
            {fallbackTitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding={loading === "eager" ? "sync" : "async"}
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
