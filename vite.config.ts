import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    target: "esnext",
    assetsInlineLimit: 4096,
    rollupOptions: {
      output: {
        manualChunks: {
          "three-core": ["three"],
          "r3f-core": ["@react-three/fiber", "@react-three/drei"],
          "r3f-physics": ["@react-three/rapier"],
          "r3f-post": ["@react-three/postprocessing"],
          "gsap-vendor": ["gsap"],
        },
      },
    },
  },
  optimizeDeps: {
    include: ["three", "@react-three/fiber", "@react-three/drei"],
  },
});
