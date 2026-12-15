# ADR 0002: Hero Interactive 3D Perspective Card & Native Palette Alignment

We removed the separate 3D geometric mesh and applied the 3D motion directly to the **`developer.ts` code card** with multi-plane depth and real-time spring physics.

## Context & Decision

A separate 3D geometric mesh competing with the code card caused visual clutter, occluded the developer code artifact, and introduced inconsistent neon/cyber palettes.

Instead, we:
1. Re-established the **`developer.ts` card** as the primary interactive visual in the Hero section.
2. Built **true 3D perspective tilt (`rotateX`, `rotateY`)** with spring physics tracking mouse movement, paired with multi-plane internal depth layers (`translateZ`) for the window bar, code lines, and cursor.
3. Aligned the color system strictly with the project's native CSS tokens (`--background`, `--foreground`, `--accent: #0a6c8f`, `--mint: #c8e6dc`, `--sand: #f3ebe0`), removing all artificial neon gradients.
4. Guaranteed rock-solid responsive layout across mobile and desktop viewports without overflow.
