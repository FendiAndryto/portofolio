# ADR 0001: Vanilla Three.js Canvas Module over React Three Fiber

We render the 3D scene using a decoupled Vanilla Three.js engine mounted through a React canvas ref rather than React Three Fiber (`@react-three/fiber`). 

Next.js 16 and React 19 introduce strict peer-dependency constraints with current R3F packages, while a standalone Three.js renderer lifecycle module provides deterministic WebGL context cleanup, zero peer-dep risks, and minimal bundle overhead.
