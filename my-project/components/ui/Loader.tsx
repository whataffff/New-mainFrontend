
"use client";

import React from "react";

type LoaderProps = {
  size?: number;
  variant?: "center" | "inline";
  className?: string;
  ariaLabel?: string;
};

export const Loader: React.FC<LoaderProps> = ({
  size = 40,
  variant = "center",
  className,
  ariaLabel = "Загрузка",
}) => {
  const borderWidth = Math.max(2, Math.round(size / 10));
  return (
    <div
      style={{
        ...(variant === "center"
          ? {
              minHeight: "50vh",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }
          : {
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
            }),
      }}
      className={className}
      role="status"
      aria-label={ariaLabel}
    >
      <div
        style={{
          width: size,
          height: size,
          borderRadius: "50%",
          border: `${borderWidth}px solid rgba(255, 255, 255, 0.3)`,
          borderTopColor: "#facc15",
          animation: "loader-spin 0.8s linear infinite",
          flexShrink: 0,
        }}
      />
    </div>
  );
};