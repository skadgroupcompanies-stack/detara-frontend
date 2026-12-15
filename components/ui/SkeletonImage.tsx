"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

export default function SkeletonImage({
  className = "",
  skeletonClassName = "",
  onLoad,
  alt,
  ...props
}: ImageProps & { skeletonClassName?: string }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      {!loaded && (
        <span
          aria-hidden="true"
          className={`skeleton absolute inset-0 ${skeletonClassName}`}
        />
      )}
      <Image
        {...props}
        alt={alt}
        onLoad={(e) => {
          setLoaded(true);
          onLoad?.(e);
        }}
        className={`${className} transition-opacity duration-300 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
      />
    </>
  );
}
