import { useEffect, useRef } from 'react';

/**
 * Flowing 3D Three.js wave ribbons & particles moving smoothly from one side to the other.
 * Dynamically imports `three` inside useEffect so SSR stays completely safe.
 */
export default function ThreeSlideBackground({ slideIndex = 0 }) {
  const containerRef = useRef(null);
  const waveSpeedBoostRef = useRef(0);

  // Subtle wave pulse whenever the slide changes
  useEffect(() => {
    waveSpeedBoostRef.current = 0.8;
  }, [slideIndex]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || typeof window === 'undefined') return;

    let animationFrameId = null;
    let renderer = null;
    let handleResize = null;
    let isDisposed = false;

    import('three').then((THREE) => {
      if (isDisposed || !container) return;

      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || window.innerHeight;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
      camera.position.set(0, 1.5, 22);

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setClearColor(0x000000, 0);
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      // Create multiple flowing horizontal sine-wave lines (Gold & Navy) moving left -> right
      const waveCount = 10;
      const pointsPerWave = 110;
      const spanX = 44;
      const waves = [];

      for (let w = 0; w < waveCount; w += 1) {
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(pointsPerWave * 3);
        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

        const isGrey = w % 2 === 0;
        const material = new THREE.LineBasicMaterial({
          color: isGrey ? 0x94a3b8 : 0xc59324,
          transparent: true,
          opacity: isGrey ? 0.22 - w * 0.01 : 0.14 - w * 0.008,
        });

        const line = new THREE.Line(geometry, material);
        scene.add(line);

        waves.push({
          line,
          geometry,
          yOffset: (w - waveCount / 2) * 1.15,
          zOffset: -w * 0.65,
          amplitude: 1.3 + (w % 3) * 0.45,
          frequency: 0.22 + (w % 4) * 0.035,
          speed: 0.35 + w * 0.04,
          phase: w * 0.6,
        });
      }

      // Flowing grey wave particle dots travelling slowly left -> right along the wave
      const particleCount = 150;
      const particlePositions = new Float32Array(particleCount * 3);
      const particleMeta = [];
      for (let i = 0; i < particleCount; i += 1) {
        const x = (Math.random() - 0.5) * spanX;
        const lane = (Math.random() - 0.5) * 10;
        const z = (Math.random() - 0.5) * 6;
        particlePositions[i * 3] = x;
        particlePositions[i * 3 + 1] = lane;
        particlePositions[i * 3 + 2] = z;
        particleMeta.push({
          x,
          baseY: lane,
          z,
          speed: 0.55 + Math.random() * 0.65,
          amp: 0.85 + Math.random() * 0.9,
          phase: Math.random() * Math.PI * 2,
        });
      }

      const particleGeo = new THREE.BufferGeometry();
      particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
      const particleMat = new THREE.PointsMaterial({
        color: 0x94a3b8,
        size: 0.22,
        transparent: true,
        opacity: 0.45,
      });
      const particles = new THREE.Points(particleGeo, particleMat);
      scene.add(particles);

      handleResize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth || window.innerWidth;
        const h = container.clientHeight || window.innerHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener('resize', handleResize);

      const clock = new THREE.Clock();
      let flowTime = 0;

      const animate = () => {
        if (isDisposed) return;
        animationFrameId = requestAnimationFrame(animate);

        const dt = Math.min(clock.getDelta(), 0.05);
        waveSpeedBoostRef.current *= 0.94;
        flowTime += dt * (0.65 + waveSpeedBoostRef.current * 0.4);

        // Animate flowing wave ribbons from left to right (slow & calm)
        waves.forEach((wave) => {
          const posAttr = wave.geometry.getAttribute('position');
          const arr = posAttr.array;

          for (let i = 0; i < pointsPerWave; i += 1) {
            const x = -spanX / 2 + (i / (pointsPerWave - 1)) * spanX;
            const y =
              wave.yOffset +
              Math.sin(x * wave.frequency - flowTime * wave.speed + wave.phase) * wave.amplitude +
              Math.cos(x * 0.12 - flowTime * 0.3 + wave.phase) * 0.5;
            const z =
              wave.zOffset +
              Math.cos(x * 0.18 - flowTime * 0.35 + wave.phase) * 0.9;

            arr[i * 3] = x;
            arr[i * 3 + 1] = y;
            arr[i * 3 + 2] = z;
          }
          posAttr.needsUpdate = true;
        });

        // Animate grey wave particles streaming slowly left -> right
        const pAttr = particleGeo.getAttribute('position');
        const pArr = pAttr.array;
        for (let i = 0; i < particleCount; i += 1) {
          const m = particleMeta[i];
          m.x += dt * m.speed * (1 + waveSpeedBoostRef.current * 0.3);
          if (m.x > spanX / 2) {
            m.x = -spanX / 2;
          }
          pArr[i * 3] = m.x;
          pArr[i * 3 + 1] =
            m.baseY + Math.sin(m.x * 0.24 - flowTime * 0.55 + m.phase) * m.amp;
          pArr[i * 3 + 2] = m.z;
        }
        pAttr.needsUpdate = true;

        renderer.render(scene, camera);
      };

      animate();
    }).catch(() => {
      // Fail silently if WebGL is unavailable
    });

    return () => {
      isDisposed = true;
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      if (handleResize) window.removeEventListener('resize', handleResize);
      if (renderer) {
        renderer.dispose();
      }
      if (container) {
        container.innerHTML = '';
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    />
  );
}
