"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const loadAFrame = async () => {
      await import("aframe");
      if (isMounted) {
        setIsReady(true);
      }
    };

    void loadAFrame();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-zinc-950 p-6 text-zinc-100">
      <h1 className="text-2xl font-semibold">Simple A-Frame Scene</h1>
      <p className="text-sm text-zinc-400">A rotating box inside an embedded scene.</p>
      <div className="h-[420px] w-full max-w-3xl overflow-hidden rounded-xl border border-zinc-700 bg-black">
        {isReady ? (
          <div
            className="h-full w-full"
            dangerouslySetInnerHTML={{
              __html: `
                <a-scene embedded background="color: #111827">
                  <a-entity position="0 1.6 4">
                    <a-camera></a-camera>
                  </a-entity>
                  <a-box position="0 1 -3" color="#4F46E5" rotation="0 45 0" animation="property: rotation; to: 0 405 0; loop: true; dur: 5000"></a-box>
                  <a-plane position="0 0 -3" rotation="-90 0 0" width="8" height="8" color="#1F2937"></a-plane>
                  <a-sky color="#0EA5E9"></a-sky>
                </a-scene>
              `,
            }}
          />
        ) : (
          <div className="flex h-full items-center justify-center text-zinc-400">
            Loading A-Frame...
          </div>
        )}
      </div>
    </main>
  );
}
