# Portfolio Motion & 3D Context

Defines the core domain language for the portfolio's interactive 3D visual layer and DOM motion systems.

## Language

**Hero Centerpiece**:
The primary interactive 3D focal object located in the Hero section viewport.
_Avoid_: 3D banner, hero model, 3D widget

**Ambient Field**:
Subtle, background-level reactive particles providing visual depth across page sections.
_Avoid_: Starfield, particle canvas, background animation

**Hybrid Cyber Glass**:
A dual-layered 3D geometry featuring an outer glowing wireframe cage and an inner frosted geometric core counter-rotating in 3D space.
_Avoid_: Glass orb, 3D model, wireframe sphere

**Mouse Parallax**:
Damped camera and object transformation responding smoothly to normalized cursor coordinates.
_Avoid_: Mouse follow, tilt effect, cursor tracking

**Dual Reaction**:
Simultaneous camera parallax and mesh rotation driven by normalized cursor coordinates with lerp damping.
_Avoid_: Mouse follow, dual tracking, gyro tilt

**Multi-Plane Depth**:
A layered visual composition where the 3D scene, glassmorphism code card, and typography move with differential parallax offsets.
_Avoid_: 2.5D layer, parallax stacking

**Dynamic Sheen**:
A radial specular glare layer on interactive cards that follows local pointer coordinates during 3D perspective tilt.
_Avoid_: Card glare, hover light, card reflection

**Magnetic Target**:
An interactive DOM element that exerts attractive spring displacement on the cursor follower when within proximity.
_Avoid_: Sticky button, hover button, snap button

**Cursor Follower**:
A spring-physics DOM overlay tracking the user pointer with contextual snap/expand on interactive elements.
_Avoid_: Custom cursor, pointer trail, magic cursor

**Strict Degradation**:
Adaptive deactivation of heavy particle fields and cursor overlays on touch devices, clamping DPR to maintain 60fps.
_Avoid_: Responsive hide, mobile toggle, battery mode
