import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const _targetRot = new THREE.Vector2();

function detectSoftwareGl(): boolean {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function HeartSculpture3D() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const width = container.clientWidth || 420;
    const height = container.clientHeight || 420;

    const scene = new THREE.Scene();

    const aspect = width / height;
    const camera = new THREE.PerspectiveCamera(42, aspect, 0.1, 100);
    const computeCameraZ = (a: number) => (a < 1 ? Math.min(10.8, 7.6 / Math.max(a, 0.72)) : 7.6);
    camera.position.set(0, 0.15, computeCameraZ(aspect));

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Mandatory studio environment map for metallic champagne gold and rose luster
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    pmrem.dispose();

    // Warm/cool 3-point lighting rig
    const hemi = new THREE.HemisphereLight(0xf6dfeb, 0x1a1333, 0.85);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xffe6bd, 2.2);
    keyLight.position.set(4.2, 4.5, 5.2);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd98aab, 1.8);
    rimLight.position.set(-4.5, 1.8, -3.5);
    scene.add(rimLight);

    const coreLight = new THREE.PointLight(0xd6b477, 1.9, 12);
    coreLight.position.set(0, 0.1, 2.6);
    scene.add(coreLight);

    // Composite sculpture group (6+ distinct sculptural parts)
    const sculpture = new THREE.Group();
    scene.add(sculpture);

    // 1. Primary sculpted beveled heart
    const heartShape = new THREE.Shape();
    heartShape.moveTo(0, -1.25);
    heartShape.bezierCurveTo(-0.35, -0.9, -1.55, -0.1, -1.55, 0.72);
    heartShape.bezierCurveTo(-1.55, 1.48, -0.68, 1.72, 0, 1.05);
    heartShape.bezierCurveTo(0.68, 1.72, 1.55, 1.48, 1.55, 0.72);
    heartShape.bezierCurveTo(1.55, -0.1, 0.35, -0.9, 0, -1.25);

    const heartGeo = new THREE.ExtrudeGeometry(heartShape, {
      depth: 0.46,
      bevelEnabled: true,
      bevelThickness: 0.28,
      bevelSize: 0.22,
      bevelSegments: 8,
      curveSegments: 36,
    });
    heartGeo.center();

    const heartMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#7B1E42'),
      emissive: new THREE.Color('#380B1D'),
      emissiveIntensity: 0.55,
      roughness: 0.18,
      metalness: 0.25,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      sheen: 0.7,
      sheenColor: new THREE.Color('#D98AAB'),
    });

    const heartMesh = new THREE.Mesh(heartGeo, heartMat);
    sculpture.add(heartMesh);

    // 2. Inner delicate gold rim frame slightly offset behind for silhouette luxury
    const frameGeo = new THREE.ExtrudeGeometry(heartShape, {
      depth: 0.08,
      bevelEnabled: true,
      bevelThickness: 0.05,
      bevelSize: 0.06,
      bevelSegments: 4,
      curveSegments: 36,
    });
    frameGeo.center();
    const goldMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#D6B477'),
      metalness: 0.92,
      roughness: 0.22,
      emissive: new THREE.Color('#4A3314'),
      emissiveIntensity: 0.25,
    });
    const heartRim = new THREE.Mesh(frameGeo, goldMat);
    heartRim.scale.set(1.06, 1.06, 0.8);
    sculpture.add(heartRim);

    // 3. Tilted outer champagne orbital ring
    const ringOuterGeo = new THREE.TorusGeometry(2.38, 0.022, 16, 120);
    const ringOuter = new THREE.Mesh(ringOuterGeo, goldMat);
    ringOuter.rotation.set(Math.PI * 0.36, 0.25, 0.2);
    sculpture.add(ringOuter);

    // 4. Secondary delicate rose-gold orbital arc
    const roseGoldMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#D98AAB'),
      metalness: 0.85,
      roughness: 0.3,
      emissive: new THREE.Color('#3B1424'),
      emissiveIntensity: 0.3,
    });
    const ringInnerGeo = new THREE.TorusGeometry(2.08, 0.014, 16, 110);
    const ringInner = new THREE.Mesh(ringInnerGeo, roseGoldMat);
    ringInner.rotation.set(-Math.PI * 0.28, -0.35, 0.55);
    sculpture.add(ringInner);

    // 5. Orbiting champagne pearl star nodes (InstancedMesh for crisp low draw-call count)
    const nodeGeo = new THREE.OctahedronGeometry(0.06, 1);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0xfff5eb,
      emissive: 0xd6b477,
      emissiveIntensity: 0.95,
      roughness: 0.2,
      metalness: 0.6,
    });
    const nodeCount = 18;
    const nodesMesh = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < nodeCount; i += 1) {
      const a = (i / nodeCount) * Math.PI * 2;
      const r = 2.38;
      dummy.position.set(Math.cos(a) * r, Math.sin(a) * r, 0);
      const s = 0.6 + (i % 3) * 0.35;
      dummy.scale.set(s, s, s);
      dummy.updateMatrix();
      nodesMesh.setMatrixAt(i, dummy.matrix);
    }
    nodesMesh.computeBoundingSphere();
    ringOuter.add(nodesMesh);

    // 6. Floating luminous stardust cloud
    const particleCount = 140;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const cGold = new THREE.Color('#D6B477');
    const cRose = new THREE.Color('#D98AAB');
    const cIvory = new THREE.Color('#FFF5EB');

    for (let i = 0; i < particleCount; i += 1) {
      const radius = 2.2 + Math.random() * 1.9;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi) * 0.7;

      const pick = i % 3 === 0 ? cGold : i % 3 === 1 ? cRose : cIvory;
      colors[i * 3] = pick.r;
      colors[i * 3 + 1] = pick.g;
      colors[i * 3 + 2] = pick.b;
    }

    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const starMat = new THREE.PointsMaterial({
      size: 0.058,
      vertexColors: true,
      transparent: true,
      opacity: 0.88,
      depthWrite: false,
    });
    const starCloud = new THREE.Points(starGeo, starMat);
    sculpture.add(starCloud);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const pointer = { x: 0, y: 0 };
    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    const handlePointerLeave = () => {
      pointer.x = 0;
      pointer.y = 0;
    };
    container.addEventListener('pointermove', handlePointerMove);
    container.addEventListener('pointerleave', handlePointerLeave);

    const handleResize = () => {
      const w = container.clientWidth || 320;
      const h = container.clientHeight || 320;
      const nextAspect = w / h;
      camera.aspect = nextAspect;
      camera.position.z = computeCameraZ(nextAspect);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);
    const resizeObserver = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(handleResize) : null;
    resizeObserver?.observe(container);

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      if (!sync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      gl.flush();
      const poll = () => {
        if (disposed) {
          gl.deleteSync(sync);
          return;
        }
        const status = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (status === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 6);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 6);
    };

    const tick = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      // Gentle heartbeat scale pulse
      const beat = 1 + Math.sin(elapsed * 2.1) * 0.028 + Math.pow(Math.max(0, Math.sin(elapsed * 2.1 - 0.5)), 8) * 0.025;
      heartMesh.scale.set(beat, beat, beat);
      heartRim.scale.set(beat * 1.06, beat * 1.06, beat * 0.8);

      // Smooth pointer parallax rotation
      _targetRot.x = pointer.y * 0.28 + Math.sin(elapsed * 0.45) * 0.08;
      _targetRot.y = pointer.x * 0.42 + Math.sin(elapsed * 0.35) * 0.25;
      sculpture.rotation.x = THREE.MathUtils.damp(sculpture.rotation.x, _targetRot.x, 4, delta);
      sculpture.rotation.y = THREE.MathUtils.damp(sculpture.rotation.y, _targetRot.y, 4, delta);

      ringOuter.rotation.z += delta * 0.22;
      ringInner.rotation.z -= delta * 0.16;
      starCloud.rotation.y += delta * 0.075;
      sculpture.position.y = Math.sin(elapsed * 0.9) * 0.09;

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('resize', handleResize);
      resizeObserver?.disconnect();

      heartGeo.dispose();
      heartMat.dispose();
      frameGeo.dispose();
      goldMat.dispose();
      ringOuterGeo.dispose();
      ringInnerGeo.dispose();
      roseGoldMat.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      starGeo.dispose();
      starMat.dispose();
      envTexture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label="Interactive glowing 3D heart sculpture surrounded by golden rings and stardust"
      className="relative w-full h-[290px] sm:h-[380px] md:h-[430px] lg:h-[480px] cursor-grab active:cursor-grabbing select-none touch-pan-y"
    />
  );
}
