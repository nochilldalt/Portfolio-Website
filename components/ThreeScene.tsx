'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ThreeScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const animationFrameRef = useRef<number | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      50,
      containerRef.current.clientWidth / containerRef.current.clientHeight,
      0.1,
      1000
    );
    camera.position.set(4, 3, 5);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ 
      alpha: true, 
      antialias: true 
    });
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    containerRef.current.appendChild(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0x3b82f6, 2);
    pointLight1.position.set(5, 5, 5);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0x9333ea, 1.5);
    pointLight2.position.set(-5, -5, 2);
    scene.add(pointLight2);

    const pointLight3 = new THREE.PointLight(0x06b6d4, 1.2);
    pointLight3.position.set(0, 5, -5);
    scene.add(pointLight3);

    // Create a group for the code structure
    const codeStructure = new THREE.Group();

    // Node positions (like a code flow diagram)
    const nodes = [
      { pos: new THREE.Vector3(-2, 1, 0), color: 0x3b82f6, size: 0.4 },
      { pos: new THREE.Vector3(0, 1.5, 0), color: 0x06b6d4, size: 0.5 },
      { pos: new THREE.Vector3(2, 1, 0), color: 0x3b82f6, size: 0.4 },
      { pos: new THREE.Vector3(-1, -0.5, 0), color: 0x9333ea, size: 0.35 },
      { pos: new THREE.Vector3(1, -0.5, 0), color: 0x9333ea, size: 0.35 },
      { pos: new THREE.Vector3(0, -1.8, 0), color: 0x06b6d4, size: 0.45 },
    ];

    // Create nodes (cubes with glow)
    const nodeMeshes: THREE.Mesh[] = [];
    nodes.forEach((node, i) => {
      // Main cube
      const geometry = new THREE.BoxGeometry(node.size, node.size, node.size);
      const material = new THREE.MeshPhongMaterial({
        color: node.color,
        emissive: node.color,
        emissiveIntensity: 0.6,
        shininess: 100,
        transparent: true,
        opacity: 0.9,
      });
      const cube = new THREE.Mesh(geometry, material);
      cube.position.copy(node.pos);

      // Wireframe overlay
      const edges = new THREE.EdgesGeometry(geometry);
      const line = new THREE.LineSegments(
        edges,
        new THREE.LineBasicMaterial({ color: 0xffffff, linewidth: 2 })
      );
      cube.add(line);

      // Outer glow sphere
      const glowGeometry = new THREE.SphereGeometry(node.size * 0.8, 16, 16);
      const glowMaterial = new THREE.MeshBasicMaterial({
        color: node.color,
        transparent: true,
        opacity: 0.2,
      });
      const glow = new THREE.Mesh(glowGeometry, glowMaterial);
      cube.add(glow);

      codeStructure.add(cube);
      nodeMeshes.push(cube);
    });

    // Create connections between nodes with animated glow
    const connections = [
      [0, 1], 
      [1, 2], 
      [0, 3], 
      [2, 4], 
      [3, 5], 
      [4, 5], 
      [1, 5],
    ];

    const connectionLines: THREE.Line[] = [];
    connections.forEach(([from, to]) => {
      const points = [nodes[from].pos, nodes[to].pos];
      const geometry = new THREE.BufferGeometry().setFromPoints(points);
      
      // Main line
      const material = new THREE.LineBasicMaterial({
        color: 0x06b6d4,
        transparent: true,
        opacity: 0.8,
        linewidth: 3,
      });
      const line = new THREE.Line(geometry, material);
      codeStructure.add(line);
      connectionLines.push(line);

      // Glowing tube around line
      const tubeGeometry = new THREE.TubeGeometry(
        new THREE.LineCurve3(nodes[from].pos, nodes[to].pos),
        20,
        0.02,
        8,
        false
      );
      const tubeMaterial = new THREE.MeshBasicMaterial({
        color: 0x06b6d4,
        transparent: true,
        opacity: 0.3,
      });
      const tube = new THREE.Mesh(tubeGeometry, tubeMaterial);
      codeStructure.add(tube);
    });

    // Data flow particles with trails
    const particleGeometry = new THREE.SphereGeometry(0.1, 8, 8);
    const particleMaterial = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 1,
    });

    const flowParticles: { 
      mesh: THREE.Mesh; 
      from: number; 
      to: number; 
      progress: number;
      trail: THREE.Line;
    }[] = [];
    
    connections.forEach(([from, to]) => {
      // Particle
      const particle = new THREE.Mesh(particleGeometry, particleMaterial.clone());
      
      // Glow around particle
      const glowGeometry = new THREE.SphereGeometry(0.15, 8, 8);
      const glowMaterial = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.5,
      });
      const glow = new THREE.Mesh(glowGeometry, glowMaterial);
      particle.add(glow);

      codeStructure.add(particle);

      // Trail
      const trailGeometry = new THREE.BufferGeometry();
      const trailPositions = new Float32Array(30); // 10 points * 3 coords
      trailGeometry.setAttribute('position', new THREE.BufferAttribute(trailPositions, 3));
      const trailMaterial = new THREE.LineBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.5,
      });
      const trail = new THREE.Line(trailGeometry, trailMaterial);
      codeStructure.add(trail);

      flowParticles.push({
        mesh: particle,
        from,
        to,
        progress: Math.random(),
        trail,
      });
    });

    scene.add(codeStructure);

    // Orbiting rings around the structure
    const ringGeometry = new THREE.TorusGeometry(3, 0.02, 16, 100);
    const ringMaterial1 = new THREE.MeshBasicMaterial({
      color: 0x3b82f6,
      transparent: true,
      opacity: 0.3,
    });
    const ring1 = new THREE.Mesh(ringGeometry, ringMaterial1);
    ring1.rotation.x = Math.PI / 2;
    codeStructure.add(ring1);

    const ringMaterial2 = new THREE.MeshBasicMaterial({
      color: 0x9333ea,
      transparent: true,
      opacity: 0.2,
    });
    const ring2 = new THREE.Mesh(ringGeometry, ringMaterial2);
    ring2.rotation.y = Math.PI / 3;
    codeStructure.add(ring2);

    // Floating background particles with varying sizes
    const bgParticlesGeometry = new THREE.BufferGeometry();
    const bgParticlesCount = 150;
    const positions = new Float32Array(bgParticlesCount * 3);
    const sizes = new Float32Array(bgParticlesCount);

    for (let i = 0; i < bgParticlesCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 15;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 15;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 15;
      sizes[i] = Math.random() * 0.1;
    }

    bgParticlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    bgParticlesGeometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    
    const bgParticlesMaterial = new THREE.PointsMaterial({
      color: 0x3b82f6,
      size: 0.08,
      transparent: true,
      opacity: 0.6,
      sizeAttenuation: true,
    });
    const bgParticles = new THREE.Points(bgParticlesGeometry, bgParticlesMaterial);
    scene.add(bgParticles);

    // Animation
    const trailHistory: Map<number, THREE.Vector3[]> = new Map();
    flowParticles.forEach((_, i) => trailHistory.set(i, []));

    const animate = () => {
      const time = Date.now() * 0.001;

      // Rotate the entire structure
      codeStructure.rotation.y += 0.003;
      codeStructure.rotation.x = Math.sin(time * 0.3) * 0.15;

      // Pulse individual nodes with different phases
      nodeMeshes.forEach((cube, i) => {
        const scale = 1 + Math.sin(time * 2 + i) * 0.15;
        cube.scale.setScalar(scale);
        cube.rotation.x += 0.01;
        cube.rotation.y += 0.01;

        // Pulse glow intensity
        const glow = cube.children[1] as THREE.Mesh;
        if (glow && glow.material) {
          (glow.material as THREE.MeshBasicMaterial).opacity = 0.2 + Math.sin(time * 3 + i) * 0.1;
        }
      });

      // Pulse connection lines
      connectionLines.forEach((line, i) => {
        if (line.material) {
          (line.material as THREE.LineBasicMaterial).opacity = 0.6 + Math.sin(time * 2 + i * 0.5) * 0.2;
        }
      });

      // Animate flow particles with trails
      flowParticles.forEach((particle, idx) => {
        particle.progress += 0.008;
        if (particle.progress > 1) {
          particle.progress = 0;
          trailHistory.set(idx, []);
        }

        const from = nodes[particle.from].pos;
        const to = nodes[particle.to].pos;
        const currentPos = new THREE.Vector3().lerpVectors(from, to, particle.progress);
        particle.mesh.position.copy(currentPos);

        // Update trail
        const history = trailHistory.get(idx) || [];
        history.unshift(currentPos.clone());
        if (history.length > 10) history.pop();
        trailHistory.set(idx, history);

        const positions = particle.trail.geometry.attributes.position.array as Float32Array;
        history.forEach((pos, i) => {
          positions[i * 3] = pos.x;
          positions[i * 3 + 1] = pos.y;
          positions[i * 3 + 2] = pos.z;
        });
        particle.trail.geometry.attributes.position.needsUpdate = true;

        // Pulse particle glow
        const glow = particle.mesh.children[0] as THREE.Mesh;
        if (glow && glow.material) {
          (glow.material as THREE.MeshBasicMaterial).opacity = 0.3 + Math.sin(time * 5 + idx) * 0.2;
        }
      });

      // Rotate rings
      ring1.rotation.z += 0.005;
      ring2.rotation.x += 0.003;

      // Animate background particles
      bgParticles.rotation.y += 0.0005;
      bgParticles.rotation.x += 0.0003;

      renderer.render(scene, camera);
      animationFrameRef.current = requestAnimationFrame(animate);
    };
    animate();

    // Handle resize
    const handleResize = () => {
      if (!containerRef.current) return;
      camera.aspect = containerRef.current.clientWidth / containerRef.current.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationFrameRef.current !== null) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      if (containerRef.current && renderer.domElement) {
        containerRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="w-full h-full rounded-lg"
      style={{ minHeight: '320px' }}
    />
  );
}