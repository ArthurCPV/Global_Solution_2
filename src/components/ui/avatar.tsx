interface AvatarProps {
  src?: string;
  alt?: string;
  fallback?: string;
  size?: number;
}

export function Avatar({ src, alt, fallback = "?", size = 40 }: AvatarProps) {
  return (
    <div
      className="rounded-full overflow-hidden bg-gray-200 flex items-center justify-center text-gray-600"
      style={{ width: size, height: size }}
    >
      {src ? (
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover"
        />
      ) : (
        <span className="font-bold">{fallback}</span>
      )}
    </div>
  );
}
