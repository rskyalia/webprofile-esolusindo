"use client";

import { useState, useEffect } from "react";
import Preloader from "./Preloader";

/**
 * Thin client shell that mounts the Preloader once.
 * Once the preloader finishes, we reveal the page content.
 */
export default function PreloaderWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const [ready, setReady] = useState(false);

  // Skip preloader if already shown this session
  useEffect(() => {
    if (sessionStorage.getItem("preloader-done")) {
      setReady(true);
    }
  }, []);

  return (
    <>
      {/* Preloader overlays everything until onComplete fires */}
      {!ready && (
        <Preloader
          onComplete={() => setReady(true)}
        />
      )}

      {/*
       * Page content is always in the DOM (good for SEO / first-paint),
       * but hidden until the preloader finishes so there's no flash.
       */}
      <div
        style={{
          visibility: ready ? "visible" : "hidden",
          // Prevent scroll during preloader
          overflow: ready ? "unset" : "hidden",
          height: ready ? "auto" : "100vh",
        }}
      >
        {children}
      </div>
    </>
  );
}
