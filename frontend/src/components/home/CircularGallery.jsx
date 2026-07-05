import { useEffect, useRef } from "react";
import {
  Renderer,
  Camera,
  Transform,
  Plane,
  Mesh,
  Program,
  Texture,
} from "ogl";

const vertexShader = /* glsl */ `
  attribute vec3 position;
  attribute vec2 uv;
  uniform mat4 modelViewMatrix;
  uniform mat4 projectionMatrix;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  precision highp float;
  uniform sampler2D tMap;
  uniform float uBorderRadius;
  varying vec2 vUv;

  float roundedBox(vec2 uv, float r) {
    vec2 q = abs(uv - 0.5) - (0.5 - r);
    return length(max(q, 0.0)) - r;
  }

  void main() {
    float d = roundedBox(vUv, uBorderRadius);
    if (d > 0.0) discard;
    gl_FragColor = texture2D(tMap, vUv);
  }
`;

function lerp(a, b, t) {
  return a + (b - a) * t;
}

export default function CircularGallery({
  items = [],
  bend = 1,
  borderRadius = 0.05,
  scrollSpeed = 2,
  scrollEase = 0.05,
}) {
  const containerRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || items.length === 0) return;

    // ── Renderer ─────────────────────────────────────────────────────────────
    const renderer = new Renderer({ alpha: true, antialias: true });
    const gl = renderer.gl;
    gl.clearColor(0, 0, 0, 0);
    el.appendChild(gl.canvas);

    // Make canvas fill container but not block pointer events by default
    gl.canvas.style.display = "block";
    gl.canvas.style.width = "100%";
    gl.canvas.style.height = "100%";

    const camera = new Camera(gl, { fov: 35 });
    camera.position.z = 5;

    const scene = new Transform();

    // ── Card geometry ─────────────────────────────────────────────────────────
    const cardW = 1.8;
    const cardH = 2.2;
    const gap = 0.3;
    const totalItems = items.length;
    const stride = cardW + gap;
    const arcAngle = Math.PI * 2 * Math.min(bend, 1);
    const radius = (stride * totalItems) / arcAngle;

    const geometry = new Plane(gl, { width: cardW, height: cardH });

    // ── Textures & meshes ─────────────────────────────────────────────────────
    const meshes = items.map((item, i) => {
      const texture = new Texture(gl);
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.src = item.image;
      img.onload = () => {
        texture.image = img;
        texture.needsUpdate = true;
      };

      const program = new Program(gl, {
        vertex: vertexShader,
        fragment: fragmentShader,
        uniforms: {
          tMap: { value: texture },
          uBorderRadius: { value: borderRadius },
        },
        transparent: true,
        cullFace: false,
      });

      const mesh = new Mesh(gl, { geometry, program });
      mesh.setParent(scene);
      return mesh;
    });

    // ── Scroll state ──────────────────────────────────────────────────────────
    let targetScroll = 0;
    let currentScroll = 0;

    const positionMeshes = (scroll) => {
      meshes.forEach((mesh, i) => {
        const angle = (i * stride) / radius + scroll / radius;
        mesh.position.x = Math.sin(angle) * radius;
        mesh.position.z = Math.cos(angle) * radius - radius;
        mesh.rotation.y = -angle;
      });
    };

    // ── Resize ────────────────────────────────────────────────────────────────
    const resize = () => {
      renderer.setSize(el.clientWidth, el.clientHeight);
      camera.perspective({ aspect: el.clientWidth / el.clientHeight });
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    // ── Drag (mouse) ──────────────────────────────────────────────────────────
    let isDown = false;
    let startX = 0;
    let startScroll = 0;

    const onMouseDown = (e) => {
      isDown = true;
      startX = e.clientX;
      startScroll = targetScroll;
      gl.canvas.style.cursor = "grabbing";
    };

    const onMouseMove = (e) => {
      if (!isDown) return;
      // Positive delta (drag right) → scroll left (negative) so gallery moves right → natural
      targetScroll = startScroll + (e.clientX - startX) * scrollSpeed * 0.005;
    };

    const onMouseUp = () => {
      isDown = false;
      gl.canvas.style.cursor = "grab";
    };

    // ── Touch ─────────────────────────────────────────────────────────────────
    let touchStartX = 0;
    let touchStartScroll = 0;

    const onTouchStart = (e) => {
      touchStartX = e.touches[0].clientX;
      touchStartScroll = targetScroll;
    };

    const onTouchMove = (e) => {
      targetScroll =
        touchStartScroll +
        (e.touches[0].clientX - touchStartX) * scrollSpeed * 0.005;
    };

    // ── Wheel: trap inside canvas, release outside ────────────────────────────
    let isHovered = false;

    const onMouseEnter = () => {
      isHovered = true;
    };
    const onMouseLeave = () => {
      isHovered = false;
      isDown = false;
    };

    const onWheel = (e) => {
      if (!isHovered) return;
      // Prevent page scroll only when cursor is over canvas
      e.preventDefault();
      // deltaY scrolls the gallery horizontally
      targetScroll -= e.deltaY * scrollSpeed * 0.003;
    };

    // Attach wheel on the element (not window) with { passive: false } so we can preventDefault
    el.addEventListener("mouseenter", onMouseEnter);
    el.addEventListener("mouseleave", onMouseLeave);
    el.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchmove", onTouchMove, { passive: true });
    // passive: false allows preventDefault to block page scroll
    el.addEventListener("wheel", onWheel, { passive: false });

    // ── Render loop ───────────────────────────────────────────────────────────
    const animate = () => {
      rafRef.current = requestAnimationFrame(animate);
      currentScroll = lerp(currentScroll, targetScroll, scrollEase);
      positionMeshes(currentScroll);
      renderer.render({ scene, camera });
    };
    animate();

    gl.canvas.style.cursor = "grab";

    return () => {
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
      if (el.contains(gl.canvas)) el.removeChild(gl.canvas);
      el.removeEventListener("mouseenter", onMouseEnter);
      el.removeEventListener("mouseleave", onMouseLeave);
      el.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchmove", onTouchMove);
      el.removeEventListener("wheel", onWheel);
    };
  }, [items, bend, borderRadius, scrollSpeed, scrollEase]);

  return (
    <div
      ref={containerRef}
      style={{ width: "100%", height: "100%", overflow: "hidden" }}
    />
  );
}
