import './style.css';
import * as THREE from 'three';
import VanillaTilt from 'vanilla-tilt';
import { 
  createIcons, 
  Orbit, 
  Zap, 
  Rocket, 
  Compass, 
  Award, 
  Timer, 
  Users, 
  Utensils, 
  BrainCircuit, 
  Cpu, 
  ShieldCheck, 
  Sparkles, 
  Medal, 
  Trophy, 
  ChevronDown, 
  X, 
  Check, 
  ArrowRight, 
  ChevronRight, 
  Search, 
  Shield, 
  Database, 
  RotateCcw, 
  Info, 
  ListChecks, 
  Wrench, 
  FolderOpen,
  Layers,
  Clock,
  Coffee,
  Box,
  Cloud,
  ChevronLeft,
  MapPin,
  Phone,
  Mail
} from 'lucide';

// Initialize Lucide Icons
function initIcons() {
  createIcons({
    icons: {
      Orbit, 
      Zap, 
      Rocket, 
      Compass, 
      Award, 
      Timer, 
      Users, 
      Utensils, 
      BrainCircuit, 
      Cpu, 
      ShieldCheck, 
      Sparkles, 
      Medal, 
      Trophy, 
      ChevronDown, 
      X, 
      Check, 
      ArrowRight, 
      ChevronRight, 
      Search, 
      Shield, 
      Database, 
      RotateCcw, 
      Info, 
      ListChecks, 
      Wrench, 
      FolderOpen,
      Layers,
      Clock,
      Coffee,
      Box,
      Cloud,
      ChevronLeft,
      MapPin,
      Phone,
      Mail
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initIcons();
  initTilt();
  initCursor();
  initScrollProgress();
  initScrollAnimations();
  initCountdown();
  initThreeParticles();
  initOscilloscope();
  initTimeline();
  initDashboard();
  initFaqs();
  initMobileMenu();
});

// Scroll Reveal Transition Animations
function initScrollAnimations() {
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -40px 0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Automatically tag and observe key components
  const elementsToReveal = document.querySelectorAll(
    '.reveal-on-scroll, .reveal-on-scroll-scale, .reveal-on-scroll-left, .reveal-on-scroll-right, section > div, .retro-stamp, .lux-card'
  );

  elementsToReveal.forEach((el, index) => {
    if (!el.classList.contains('reveal-on-scroll') && 
        !el.classList.contains('reveal-on-scroll-scale') && 
        !el.classList.contains('reveal-on-scroll-left') && 
        !el.classList.contains('reveal-on-scroll-right')) {
      el.classList.add('reveal-on-scroll');
    }
    
    // Add staggered delay for sibling elements inside grids
    if (el.parentElement && (el.parentElement.classList.contains('grid') || el.parentElement.classList.contains('flex'))) {
      const siblingIndex = Array.from(el.parentElement.children).indexOf(el);
      if (siblingIndex > 0) {
        const delayClass = `stagger-${Math.min(siblingIndex, 6)}`;
        el.classList.add(delayClass);
      }
    }

    observer.observe(el);
  });
}

function initMobileMenu() {
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');

  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileNav.classList.toggle('hidden');
    });
  }

  window.toggleMobileMenu = function() {
    if (mobileNav) mobileNav.classList.add('hidden');
  };
}

// Initialize VanillaTilt
function initTilt() {
  VanillaTilt.init(document.querySelectorAll(".tilt-card"), {
    max: 10,
    speed: 400,
    glare: true,
    "max-glare": 0.15,
  });
}

// Cyber Custom Cursor with luxury theme colors
function initCursor() {
  const dot = document.getElementById('cursor-dot');
  const glow = document.getElementById('cursor-glow');
  
  if (!dot || !glow) return;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let dotX = mouseX;
  let dotY = mouseY;
  let glowX = mouseX;
  let glowY = mouseY;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function updateCursor() {
    dotX += (mouseX - dotX) * 0.3;
    dotY += (mouseY - dotY) * 0.3;
    glowX += (mouseX - glowX) * 0.12;
    glowY += (mouseY - glowY) * 0.12;

    dot.style.left = `${dotX}px`;
    dot.style.top = `${dotY}px`;
    glow.style.left = `${glowX}px`;
    glow.style.top = `${glowY}px`;

    requestAnimationFrame(updateCursor);
  }
  updateCursor();

  const addHoverEffects = () => {
    const interactive = document.querySelectorAll('.interactive-hover, a, button, input, select, textarea, details, summary');
    interactive.forEach(elem => {
      if (elem.dataset.cursorBound) return;
      elem.dataset.cursorBound = "true";

      elem.addEventListener('mouseenter', () => {
        dot.classList.add('hovered');
        glow.classList.add('hovered');
      });
      elem.addEventListener('mouseleave', () => {
        dot.classList.remove('hovered');
        glow.classList.remove('hovered');
      });
    });
  };
  
  addHoverEffects();
  
  const observer = new MutationObserver(addHoverEffects);
  observer.observe(document.body, { childList: true, subtree: true });
}

// Scroll Progress
function initScrollProgress() {
  const progressBar = document.getElementById('scroll-progress');
  if (!progressBar) return;

  window.addEventListener('scroll', () => {
    const windowScroll = document.documentElement.scrollTop || document.body.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (windowScroll / height) * 100;
    progressBar.style.width = `${scrolled}%`;
  });
}

// Countdown Timer targeting September 24, 2026 09:00 AM IST
function initCountdown() {
  const hackDate = new Date('2026-09-24T09:00:00+05:30').getTime();

  const daysEl = document.getElementById('cd-days') || document.getElementById('days');
  const hoursEl = document.getElementById('cd-hours') || document.getElementById('hours');
  const minsEl = document.getElementById('cd-mins') || document.getElementById('mins');
  const secsEl = document.getElementById('cd-secs') || document.getElementById('secs');

  if (!daysEl) return;

  function updateCountdown() {
    const now = new Date().getTime();
    const diff = hackDate - now;

    if (diff < 0) {
      daysEl.innerText = "00";
      hoursEl.innerText = "00";
      minsEl.innerText = "00";
      secsEl.innerText = "00";
      return;
    }

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((diff % (1000 * 60)) / 1000);

    daysEl.innerText = String(d).padStart(2, '0');
    hoursEl.innerText = String(h).padStart(2, '0');
    minsEl.innerText = String(m).padStart(2, '0');
    secsEl.innerText = String(s).padStart(2, '0');
  }

  setInterval(updateCountdown, 1000);
  updateCountdown();
}

// Retro CRT Robotic Kinematics & Cybernetic Telemetry Animation
function initOscilloscope() {
  const canvas = document.getElementById('oscilloscope-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let animationFrameId;
  let t = 0;
  let mouse = { x: null, y: null, isHovered: false };
  let sparks = [];

  function resize() {
    canvas.width = canvas.parentElement.clientWidth || 360;
    canvas.height = canvas.parentElement.clientHeight || 180;
  }
  resize();
  window.addEventListener('resize', resize);

  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = (e.clientX - rect.left) * (canvas.width / rect.width);
    mouse.y = (e.clientY - rect.top) * (canvas.height / rect.height);
    mouse.isHovered = true;
  });

  canvas.addEventListener('mouseleave', () => {
    mouse.isHovered = false;
  });

  function draw() {
    // Semi-transparent background for phosphor trail persistence
    ctx.fillStyle = 'rgba(10, 24, 32, 0.32)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const w = canvas.width;
    const h = canvas.height;

    // 1. Futuristic Blueprint Grid & Coordinate Marks
    ctx.strokeStyle = 'rgba(0, 245, 255, 0.08)';
    ctx.lineWidth = 1;
    const gridStep = 18;
    for (let x = 0; x < w; x += gridStep) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += gridStep) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // 2. Vertical HUD Scanning Line
    const scanY = (Math.sin(t * 1.5) * 0.5 + 0.5) * h;
    ctx.strokeStyle = 'rgba(0, 245, 255, 0.25)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, scanY);
    ctx.lineTo(w, scanY);
    ctx.stroke();

    // 3. Robotic Kinematic Arm Calculation
    // Base Station
    const baseX = w * 0.32;
    const baseY = h * 0.85;

    // Target position for robotic gripper
    let targetX, targetY;
    if (mouse.isHovered && mouse.x !== null) {
      targetX = mouse.x;
      targetY = mouse.y;
    } else {
      // Smooth organic Lissajous loop across the circuit board
      targetX = w * 0.55 + Math.cos(t * 1.8) * (w * 0.25) + Math.sin(t * 0.9) * 20;
      targetY = h * 0.45 + Math.sin(t * 2.4) * (h * 0.28);
    }

    // Inverse Kinematics for 2 main links (Shoulder to Wrist)
    const L1 = h * 0.42; // Upper arm length
    const L2 = h * 0.38; // Forearm length

    const dx = targetX - baseX;
    const dy = targetY - baseY;
    const dist = Math.min(Math.sqrt(dx * dx + dy * dy), L1 + L2 - 2);
    const targetAngle = Math.atan2(dy, dx);

    // Law of cosines for elbow angle
    const cosAngle2 = (dist * dist - L1 * L1 - L2 * L2) / (2 * L1 * L2);
    const angle2 = -Math.acos(Math.max(-1, Math.min(1, cosAngle2)));

    // Shoulder angle
    const angle1 = targetAngle - Math.atan2(L2 * Math.sin(angle2), L1 + L2 * Math.cos(angle2));

    // Joint Coordinates
    const elbowX = baseX + L1 * Math.cos(angle1);
    const elbowY = baseY + L1 * Math.sin(angle1);

    const wristX = elbowX + L2 * Math.cos(angle1 + angle2);
    const wristY = elbowY + L2 * Math.sin(angle1 + angle2);

    // Claw direction angle
    const clawAngle = angle1 + angle2 + Math.sin(t * 3) * 0.15;
    const clawLen = 14;
    const clawTipX = wristX + Math.cos(clawAngle) * clawLen;
    const clawTipY = wristY + Math.sin(clawAngle) * clawLen;

    // 4. Render Robotic Base Turret
    ctx.fillStyle = '#1b3b4b';
    ctx.strokeStyle = '#00f5ff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(baseX, baseY, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Base gear teeth markings
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + t * 0.5;
      ctx.beginPath();
      ctx.moveTo(baseX + Math.cos(a) * 10, baseY + Math.sin(a) * 10);
      ctx.lineTo(baseX + Math.cos(a) * 17, baseY + Math.sin(a) * 17);
      ctx.stroke();
    }

    // 5. Draw Arm Segments (Mechanical Links with Double Lines & Hydraulic Pistons)
    // Segment 1 (Shoulder to Elbow)
    ctx.strokeStyle = '#00f5ff';
    ctx.shadowColor = '#00f5ff';
    ctx.shadowBlur = 8;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(baseX, baseY);
    ctx.lineTo(elbowX, elbowY);
    ctx.stroke();

    // Hydraulic piston line on upper arm
    ctx.strokeStyle = '#c85a32';
    ctx.shadowColor = '#c85a32';
    ctx.shadowBlur = 4;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(baseX + Math.cos(angle1 + 0.3) * 6, baseY + Math.sin(angle1 + 0.3) * 6);
    ctx.lineTo(elbowX - Math.cos(angle1) * 8, elbowY - Math.sin(angle1) * 8);
    ctx.stroke();

    // Elbow Servo Joint
    ctx.fillStyle = '#0f2733';
    ctx.strokeStyle = '#00f5ff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(elbowX, elbowY, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Segment 2 (Elbow to Wrist)
    ctx.strokeStyle = '#00f5ff';
    ctx.lineWidth = 3.5;
    ctx.shadowBlur = 6;
    ctx.beginPath();
    ctx.moveTo(elbowX, elbowY);
    ctx.lineTo(wristX, wristY);
    ctx.stroke();

    // Wrist Servo Joint
    ctx.fillStyle = '#c85a32';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(wristX, wristY, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // 6. Dual Robotic Claw / Gripper
    const clawSpread = 0.4 + Math.sin(t * 4) * 0.15;
    ctx.strokeStyle = '#00f5ff';
    ctx.lineWidth = 2;
    // Left claw finger
    ctx.beginPath();
    ctx.moveTo(wristX, wristY);
    ctx.lineTo(wristX + Math.cos(clawAngle - clawSpread) * clawLen, wristY + Math.sin(clawAngle - clawSpread) * clawLen);
    ctx.lineTo(clawTipX, clawTipY);
    ctx.stroke();
    // Right claw finger
    ctx.beginPath();
    ctx.moveTo(wristX, wristY);
    ctx.lineTo(wristX + Math.cos(clawAngle + clawSpread) * clawLen, wristY + Math.sin(clawAngle + clawSpread) * clawLen);
    ctx.lineTo(clawTipX, clawTipY);
    ctx.stroke();

    // 7. Glowing Laser Welding Beam & Target Reticle
    ctx.strokeStyle = '#ff0055';
    ctx.shadowColor = '#ff0055';
    ctx.shadowBlur = 10;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(clawTipX, clawTipY);
    ctx.lineTo(targetX, targetY);
    ctx.stroke();

    // Target Reticle
    ctx.strokeStyle = '#c85a32';
    ctx.shadowColor = '#c85a32';
    ctx.shadowBlur = 8;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(targetX, targetY, 9, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(targetX, targetY, 3, 0, Math.PI * 2);
    ctx.stroke();

    // Emit welding sparks
    if (Math.random() > 0.3) {
      for (let i = 0; i < 3; i++) {
        sparks.push({
          x: targetX,
          y: targetY,
          vx: (Math.random() - 0.5) * 4,
          vy: (Math.random() - 0.5) * 4 - 1,
          life: 1.0,
          color: Math.random() > 0.5 ? '#00f5ff' : '#ff9900'
        });
      }
    }

    // Render and update sparks
    sparks.forEach((sp, i) => {
      sp.x += sp.vx;
      sp.y += sp.vy;
      sp.life -= 0.04;

      ctx.fillStyle = sp.color;
      ctx.shadowColor = sp.color;
      ctx.shadowBlur = 4;
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, Math.max(0.5, sp.life * 2), 0, Math.PI * 2);
      ctx.fill();
    });
    sparks = sparks.filter(s => s.life > 0);

    // 8. Cybernetic Radar HUD (Top Right Corner)
    const radarX = w * 0.84;
    const radarY = h * 0.32;
    const radarR = h * 0.22;

    ctx.strokeStyle = 'rgba(0, 245, 255, 0.4)';
    ctx.shadowColor = '#00f5ff';
    ctx.shadowBlur = 4;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(radarX, radarY, radarR, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(radarX, radarY, radarR * 0.5, 0, Math.PI * 2);
    ctx.stroke();

    // Radar Crosshairs
    ctx.beginPath();
    ctx.moveTo(radarX - radarR, radarY);
    ctx.lineTo(radarX + radarR, radarY);
    ctx.moveTo(radarX, radarY - radarR);
    ctx.lineTo(radarX, radarY + radarR);
    ctx.stroke();

    // Rotating Radar Sweep Beam
    const sweepAngle = t * 2.2;
    const gradient = ctx.createRadialGradient(radarX, radarY, 0, radarX, radarY, radarR);
    gradient.addColorStop(0, 'rgba(0, 245, 255, 0.4)');
    gradient.addColorStop(1, 'rgba(0, 245, 255, 0)');
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.moveTo(radarX, radarY);
    ctx.arc(radarX, radarY, radarR, sweepAngle, sweepAngle + 0.6);
    ctx.closePath();
    ctx.fill();

    // Radar Target Blips
    const blipX = radarX + Math.cos(t * 0.8) * (radarR * 0.6);
    const blipY = radarY + Math.sin(t * 0.8) * (radarR * 0.6);
    ctx.fillStyle = '#ff3366';
    ctx.shadowColor = '#ff3366';
    ctx.shadowBlur = 6;
    ctx.beginPath();
    ctx.arc(blipX, blipY, 2.5, 0, Math.PI * 2);
    ctx.fill();

    // 9. Digital HUD Telemetry Overlay Text
    ctx.shadowBlur = 0;
    ctx.font = '9px "JetBrains Mono", monospace';
    ctx.fillStyle = '#00f5ff';
    ctx.fillText(`J1:${(angle1 * 57.3).toFixed(1)}° J2:${(angle2 * 57.3).toFixed(1)}°`, 8, 16);
    ctx.fillStyle = '#c85a32';
    ctx.fillText(`POS:[${Math.round(targetX)},${Math.round(targetY)}]`, 8, 28);
    ctx.fillStyle = '#a8e6cf';
    ctx.fillText(`KINEMATICS: ACTIVE`, 8, h - 8);

    ctx.fillStyle = 'rgba(0, 245, 255, 0.7)';
    ctx.fillText(`RADAR 360°`, radarX - 22, radarY + radarR + 12);

    t += 0.03;
    animationFrameId = requestAnimationFrame(draw);
  }

  draw();
}

// Three.js Particle Background (Retro Blueprint & Dust)
function initThreeParticles() {
  const canvas = document.getElementById('anti-gravity-canvas');
  if (!canvas) return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });

  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const count = 700;
  const geometry = new THREE.BufferGeometry();
  
  const positions = new Float32Array(count * 3);
  const speeds = new Float32Array(count);
  const defaultX = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 50;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 50;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 40;
    speeds[i] = 0.015 + Math.random() * 0.025;
    defaultX[i] = positions[i * 3];
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  let particleColor = new THREE.Color(0x1b3b4b); // Retro Blueprint Teal
  const material = new THREE.PointsMaterial({
    size: 0.16,
    color: particleColor,
    transparent: true,
    opacity: 0.35,
    blending: THREE.NormalBlending,
  });

  const particleSystem = new THREE.Points(geometry, material);
  scene.add(particleSystem);
  camera.position.z = 20;

  let mouse = new THREE.Vector2(-999, -999);

  window.addEventListener('mousemove', (e) => {
    mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
  });

  window.addEventListener('mouseout', () => {
    mouse.set(-999, -999);
  });

  let currentSpeedMult = 1.0;
  let targetSpeedMult = 1.0;
  const targetColor = new THREE.Color(0x1b3b4b);

  function animate() {
    requestAnimationFrame(animate);
    
    currentSpeedMult += (targetSpeedMult - currentSpeedMult) * 0.05;
    material.color.lerp(targetColor, 0.05);

    const pos = geometry.attributes.position.array;
    const mouse3D = new THREE.Vector3(mouse.x * 25, mouse.y * 15, 0);
    const checkMouse = mouse.x !== -999;

    for (let i = 0; i < count; i++) {
      const px = pos[i * 3];
      const py = pos[i * 3 + 1];
      const pz = pos[i * 3 + 2];

      let currentSpeed = speeds[i] * currentSpeedMult;
      pos[i * 3 + 1] += currentSpeed;

      if (checkMouse) {
        const dx = px - mouse3D.x;
        const dy = py - mouse3D.y;
        const dz = pz - mouse3D.z;
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        const radius = 6.5;

        if (dist < radius) {
          const force = (radius - dist) / radius * 0.15;
          pos[i * 3] += (dx / dist) * force;
          pos[i * 3 + 1] += (dy / dist) * force;
        } else {
          pos[i * 3] += (defaultX[i] - pos[i * 3]) * 0.01;
        }
      } else {
        pos[i * 3] += (defaultX[i] - pos[i * 3]) * 0.01;
      }

      if (pos[i * 3 + 1] > 25) {
        pos[i * 3 + 1] = -25;
        pos[i * 3] = (Math.random() - 0.5) * 50;
        defaultX[i] = pos[i * 3];
      }
    }

    geometry.attributes.position.needsUpdate = true;
    particleSystem.rotation.y += 0.001 * currentSpeedMult;
    renderer.render(scene, camera);
  }
  animate();

  const thrustBtn = document.getElementById('thrust-toggle-btn');
  const thrustStatus = document.getElementById('thrust-status');
  
  if (thrustBtn && thrustStatus) {
    // Sync default visual text to match Active/Active state
    thrustStatus.innerText = "Active";
    
    thrustBtn.addEventListener('click', () => {
      hyperSpeed = !hyperSpeed;
      if (hyperSpeed) {
        targetSpeedMult = 3.0;
        targetColor.setHex(0xec4899); // electricPink
        thrustStatus.innerText = "HYPER";
        thrustStatus.className = "text-electricPink";
        thrustBtn.classList.add('border-pink-500/50', 'text-pink-300');
        
        const title = document.getElementById('hero-gravity-title');
        if (title) {
          title.classList.remove('glow-heading');
          title.classList.add('glow-pink-heading');
        }
      } else {
        targetSpeedMult = 1.0;
        targetColor.setHex(0x00f5ff); // cyberCyan
        thrustStatus.innerText = "Active";
        thrustStatus.className = "text-cyberCyan";
        thrustBtn.classList.remove('border-pink-500/50', 'text-pink-300');
        
        const title = document.getElementById('hero-gravity-title');
        if (title) {
          title.classList.add('glow-heading');
          title.classList.remove('glow-pink-heading');
        }
      }
    });
  }

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
}

// Timeline data aligned with the new roadmap & schedule sections
const scheduleData = {
  day1: [
    { time: "Phase 01", title: "Online Proposal Abstract & PPT Submission", desc: "Form your squad (3-5 members), select your problem track, upload your solution architecture presentation slides, and complete Phase 1 screening.", type: "Open" },
    { time: "Phase 02", title: "Shortlist & Selection Announcement", desc: "Proposals undergo rigorous review by our expert academic and industry research panel. The top 100 teams nationwide receive formal invitations to the on-campus grand finale.", type: "Review" },
    { time: "Phase 03", title: "24-Hour Grand Onsite Finale", desc: "The main building sprint at ESEC Campus. 24 hours of non-stop coding, hardware prototyping, meal pits, mentor checkpoints, and live jury pitches.", type: "Finale" }
  ],
  day2: [
    { time: "09:00 AM", title: "Onboarding & Kit Deliveries", desc: "Team check-ins, custom badge printing, and official swag kit distribution at ESEC campus.", type: "Milestone" },
    { time: "10:30 AM", title: "Keynote & 24H Hackathon Kickoff", desc: "Final problem briefings, sandbox connections open, and the 24-hour countdown begins.", type: "Coding" },
    { time: "03:00 PM", title: "Mentorship Round 1", desc: "Industry mentors inspect database architectures, hardware prototypes, and scaling strategies.", type: "Mentoring" },
    { time: "09:00 AM", title: "Final Evaluation & Auditing", desc: "Code submission locks. Panel audits repository commits, working hardware, and build sanity.", type: "Review" },
    { time: "02:00 PM", title: "Grand Finale Jury Pitches & Awards", desc: "Top final teams demo working prototypes before our executive jury. Award announcements and cash prize payouts.", type: "Milestone" }
  ]
};

// Interactive schedule roadmap
function initTimeline() {
  const day1Btn = document.getElementById('day1-btn');
  const day2Btn = document.getElementById('day2-btn');
  const container = document.getElementById('timeline-container');
  const detailCard = document.getElementById('timeline-detail-card');

  if (!day1Btn || !day2Btn || !container) return;

  function renderTimeline(day) {
    container.innerHTML = '';
    const items = scheduleData[day];
    
    if (day === 'day1') {
      container.className = 'grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10';
    } else {
      container.className = 'grid grid-cols-1 md:grid-cols-5 gap-4 relative z-10';
    }

    items.forEach((item) => {
      const colDiv = document.createElement('div');
      colDiv.className = 'lux-card p-6 rounded-2xl relative cursor-pointer group bg-parchment border-2 border-parchmentBorder hover:border-terracotta transition-all flex flex-col justify-between min-h-[170px] interactive-hover';
      colDiv.onclick = () => showTimelineDetail(item);

      colDiv.innerHTML = `
        <div>
          <span class="text-xs font-mono text-terracotta font-bold">${item.time}</span>
          <h4 class="font-syne font-bold text-retroTeal text-base mt-1.5 group-hover:text-terracotta transition">${item.title}</h4>
        </div>
        <div class="flex items-center justify-between mt-4 border-t border-parchmentBorder pt-3">
          <span class="text-[10px] font-mono font-bold text-retroTeal/60 uppercase">${item.type}</span>
          <span class="text-terracotta text-xs font-mono font-bold flex items-center gap-1 group-hover:underline">
            Details <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
          </span>
        </div>
      `;
      container.appendChild(colDiv);
    });

    showTimelineDetail(items[0]);
    initIcons();
  }

  function showTimelineDetail(item) {
    const timeEl = document.getElementById('detail-time');
    const titleEl = document.getElementById('detail-title');
    const descEl = document.getElementById('detail-desc');
    const badgeEl = document.getElementById('detail-badge');

    if (!timeEl || !titleEl || !descEl || !badgeEl) return;

    timeEl.innerText = item.time;
    titleEl.innerText = item.title;
    descEl.innerText = item.desc;
    badgeEl.innerText = item.type;

    badgeEl.className = 'px-3 py-1 rounded-full text-xs font-mono font-bold uppercase ';
    if (item.type === 'Open') {
      badgeEl.classList.add('bg-retroTeal', 'text-white');
    } else if (item.type === 'Review') {
      badgeEl.classList.add('bg-terracotta', 'text-white');
    } else if (item.type === 'Finale') {
      badgeEl.classList.add('bg-retroGoldDark', 'text-white');
    } else if (item.type === 'Coding') {
      badgeEl.classList.add('bg-terracottaDark', 'text-white');
    } else {
      badgeEl.classList.add('bg-emerald-800', 'text-white');
    }

    detailCard.classList.remove('hidden');
  }

  day1Btn.addEventListener('click', () => {
    day1Btn.className = 'px-6 py-2.5 rounded-xl font-syne font-bold text-xs sm:text-sm bg-terracotta text-white shadow-[3px_3px_0px_#1b3b4b] transition interactive-hover';
    day2Btn.className = 'px-6 py-2.5 rounded-xl font-syne font-bold text-xs sm:text-sm border-2 border-retroTeal bg-parchmentLight text-retroTeal hover:bg-parchmentDark transition interactive-hover';
    renderTimeline('day1');
  });

  day2Btn.addEventListener('click', () => {
    day2Btn.className = 'px-6 py-2.5 rounded-xl font-syne font-bold text-xs sm:text-sm bg-terracotta text-white shadow-[3px_3px_0px_#1b3b4b] transition interactive-hover';
    day1Btn.className = 'px-6 py-2.5 rounded-xl font-syne font-bold text-xs sm:text-sm border-2 border-retroTeal bg-parchmentLight text-retroTeal hover:bg-parchmentDark transition interactive-hover';
    renderTimeline('day2');
  });

  renderTimeline('day1');
}

// Track details matching the official categories
const tracksDetails = {
  agritech: {
    title: "AgriTech & GreenTech 🌱",
    icon: "leaf",
    color: "text-emerald-700 bg-emerald-100 border-2 border-emerald-300",
    desc: "Smart farming systems, automated crop health monitoring, precision agriculture tools, and GreenTech solutions.",
    prompts: [
      "AI models predicting soil moisture and nutrient deficiencies on edge microcontrollers.",
      "Autonomous crop monitoring drones analyzing vegetation health via multi-spectral indices.",
      "Smart irrigation valves optimizing water supply using real-time environment metrics."
    ],
    tech: ["Python", "IoT Devices", "Edge AI", "MQTT", "Arduino"]
  },
  robotics: {
    title: "Robotics & Drones 🤖",
    icon: "bot",
    color: "text-retroTeal bg-blue-100 border-2 border-blue-300",
    desc: "Autonomous mobile robots, unmanned aerial systems (drones), and robotic kinematic controllers.",
    prompts: [
      "Autonomous drone routing for warehouse inventory tracking.",
      "Object classification and navigation systems for warehouse robotic arms.",
      "Real-time telemetry networks controlling multi-agent robotic collaborative tasks."
    ],
    tech: ["ROS2", "Python", "C++", "OpenCV", "Robotic controllers"]
  },
  healthcare: {
    title: "Healthcare & Assistive Technology 🏥",
    icon: "activity",
    color: "text-rose-700 bg-rose-100 border-2 border-rose-300",
    desc: "Intelligent medical diagnosis, patient care telemetry, bio-sensors, and assistive devices.",
    prompts: [
      "Predictive tools aiding early anomaly detection on low-compute edge setups.",
      "Smart wearable rehabilitation controllers assisting motor recovery.",
      "Real-time diagnostic analysis loops processing telemetry sensor waveforms."
    ],
    tech: ["AI Models", "Python", "Telemetry APIs", "Edge microcontrollers"]
  },
  sustainability: {
    title: "Sustainable & Clean Technology ♻️",
    icon: "refresh-cw",
    color: "text-emerald-700 bg-emerald-100 border-2 border-emerald-300",
    desc: "Renewable energy optimization, carbon credit registries, waste recycling tech, and clean energy systems.",
    prompts: [
      "Carbon credit registries tracking agricultural offsets in real-time.",
      "Intelligent smart-grid local switches balancing distribution weights.",
      "Telemetry systems reporting industrial exhaust counts directly to verification nodes."
    ],
    tech: ["Python", "Edge APIs", "MQTT", "Database systems"]
  },
  manufacturing: {
    title: "Industrial Automation & Smart Manufacturing ⚙️",
    icon: "settings",
    color: "text-purple-700 bg-purple-100 border-2 border-purple-300",
    desc: "IoT-driven factory operations, digital twins, predictive machine diagnostics, and automated workflows.",
    prompts: [
      "Factory equipment health monitoring using vibration sensors and edge learning.",
      "Real-time inventory optimization networks utilizing smart weight racks.",
      "Automated manufacturing pipelines coordinating multi-stage process validation."
    ],
    tech: ["MQTT", "Node-RED", "Siemens APIs", "Edge devices"]
  },
  ai_electronics: {
    title: "AI, Electronics & Intelligent Systems 🧠",
    icon: "brain-circuit",
    color: "text-terracotta bg-orange-100 border-2 border-orange-300",
    desc: "Neural accelerators, embedded edge computing, speech/vision modeling, and smart hardware controllers.",
    prompts: [
      "AI models optimized for ultra-low power embedded electronics.",
      "Real-time local speech-to-text translators running on edge microchips.",
      "Neural accelerators processing image segmentation datasets locally."
    ],
    tech: ["TinyML", "TensorFlow Lite", "Arduino", "ESP32"]
  },
  smart_cities: {
    title: "Smart Cities & Mobility 🚗",
    icon: "car",
    color: "text-amber-700 bg-amber-100 border-2 border-amber-300",
    desc: "Congestion-aware routing, smart parking networks, public transit dispatch, and automated logistics.",
    prompts: [
      "Decentralized parking sensor grids displaying real-time space occupancy.",
      "Smart traffic light controller adjusting cycles dynamically via vehicle cameras.",
      "Route optimization models planning transit dispatch for delivery agents."
    ],
    tech: ["Google Maps APIs", "Node.js", "Python", "MQTT"]
  },
  open: {
    title: "Open Innovation 💡",
    icon: "lightbulb",
    color: "text-cyan-800 bg-cyan-100 border-2 border-cyan-300",
    desc: "Unleash your imagination. Build any innovative hardware or software solution that solves real-world needs.",
    prompts: [
      "Creative projects addressing community service and utility goals.",
      "Interactive systems assisting web accessibility and navigation loops.",
      "Decentralized community safety alerts and verification dashboards."
    ],
    tech: ["HTML5", "Vite", "Tailwind CSS", "Firebase", "Node.js"]
  }
};

window.showTrackDetail = function(trackKey) {
  const track = tracksDetails[trackKey];
  if (!track) return;

  const modal = document.getElementById('track-modal');
  const title = document.getElementById('track-modal-title');
  const desc = document.getElementById('track-modal-desc');
  const iconContainer = document.getElementById('track-modal-icon-container');
  const promptsList = document.getElementById('track-modal-prompts');
  const techContainer = document.getElementById('track-modal-tech');

  if (!modal || !title || !desc || !iconContainer || !promptsList || !techContainer) return;

  title.innerText = track.title;
  desc.innerText = track.desc;

  iconContainer.className = `w-14 h-14 rounded-2xl flex items-center justify-center ${track.color}`;
  iconContainer.innerHTML = `<i data-lucide="${track.icon}" class="w-7 h-7"></i>`;

  promptsList.innerHTML = '';
  track.prompts.forEach(p => {
    const li = document.createElement('li');
    li.innerText = p;
    promptsList.appendChild(li);
  });

  techContainer.innerHTML = '';
  track.tech.forEach(t => {
    const span = document.createElement('span');
    span.className = 'px-3 py-1.5 rounded-lg bg-parchment border border-parchmentBorder text-retroTeal font-mono text-xs font-bold';
    span.innerText = t;
    techContainer.appendChild(span);
  });

  modal.classList.remove('hidden');
  initIcons();
};

window.closeTrackModal = function() {
  const modal = document.getElementById('track-modal');
  if (modal) modal.classList.add('hidden');
};

// Form Step handlers
let currentFormStep = 1;

window.openModal = function() {
  document.getElementById('reg-modal').classList.remove('hidden');
  currentFormStep = 1;
  showFormStep(1);
};

window.closeModal = function() {
  document.getElementById('reg-modal').classList.add('hidden');
};

function showFormStep(step) {
  document.querySelectorAll('.form-step').forEach(p => p.classList.remove('active'));
  const panel = document.getElementById(`step-panel-${step}`);
  if (panel) panel.classList.add('active');

  const step1 = document.getElementById('ind-step-1');
  const step2 = document.getElementById('ind-step-2');
  const step3 = document.getElementById('ind-step-3');

  const line1 = document.getElementById('line-step-1');
  const line2 = document.getElementById('line-step-2');

  const txt2 = document.getElementById('txt-step-2');
  const txt3 = document.getElementById('txt-step-3');

  if (step1 && step2 && step3) {
    [step2, step3].forEach(el => {
      el.className = 'w-8 h-8 rounded-full bg-parchment border-2 border-parchmentBorder text-retroTeal font-bold flex items-center justify-center';
    });
    [line1, line2].forEach(el => {
      if (el) el.className = 'h-0.5 flex-1 bg-parchmentBorder mx-2';
    });
    [txt2, txt3].forEach(el => {
      if (el) el.className = 'text-retroTeal/60';
    });

    if (step >= 2) {
      step2.className = 'w-8 h-8 rounded-full bg-terracotta text-white font-bold flex items-center justify-center shadow-sm';
      if (line1) line1.className = 'h-0.5 flex-1 bg-terracotta mx-2';
      if (txt2) txt2.className = 'text-retroTeal font-bold';
    }
    if (step === 3) {
      step3.className = 'w-8 h-8 rounded-full bg-terracotta text-white font-bold flex items-center justify-center shadow-sm';
      if (line2) line2.className = 'h-0.5 flex-1 bg-terracotta mx-2';
      if (txt3) txt3.className = 'text-retroTeal font-bold';
    }
  }

  currentFormStep = step;
  initIcons();
}

window.nextStep = function(targetStep) {
  if (targetStep > currentFormStep) {
    if (currentFormStep === 1) {
      const name = document.getElementById('reg-team-name').value.trim();
      if (!name) {
        showCustomAlert("Please enter a valid Team Name.", "warning");
        return;
      }
    } else if (currentFormStep === 2) {
      const name = document.getElementById('reg-leader-name').value.trim();
      const email = document.getElementById('reg-leader-email').value.trim();
      const college = document.getElementById('reg-leader-college').value.trim();

      if (!name || !email || !college) {
        showCustomAlert("Please fill in leader details.", "warning");
        return;
      }
      if (!validateEmail(email)) {
        showCustomAlert("Please enter a valid email address.", "warning");
        return;
      }
    }
  }
  showFormStep(targetStep);
};

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+$/.test(email);
}

// Dashboard proposal dataset
const mockSeedTeams = [
  { teamName: "QuantumForge", size: 4, github: "https://github.com/quantumforge/abstract", leaderName: "Vikram Malhotra", leaderEmail: "vikram@iitb.ac.in", leaderCollege: "IIT Bombay", track: "AI, Electronics & Intelligent Systems 🧠", idea: "Build an intelligent edge AI accelerator board.", status: "Approved", date: "2026-08-22T08:14:00.000Z" },
  { teamName: "HeliosEdge", size: 3, github: "https://drive.google.com/file/d/heliosedge", leaderName: "Ananya Joshi", leaderEmail: "helios@coep.org", leaderCollege: "COEP Pune", track: "Healthcare & Assistive Technology 🏥", idea: "Code that saves lives - diagnostic tools.", status: "Approved", date: "2026-08-22T14:45:00.000Z" },
  { teamName: "ZKPrime", size: 3, github: "https://github.com/zkprime/voting-proofs", leaderName: "Rohan Verma", leaderEmail: "rohan@bits.ac.in", leaderCollege: "BITS Pilani", track: "Open Innovation 💡", idea: "Self-sovereign telemetry validations.", status: "In Review", date: "2026-08-23T02:30:00.000Z" },
  { teamName: "EcoSync", size: 4, github: "https://drive.google.com/file/d/ecosync", leaderName: "Priyanka Roy", leaderEmail: "ecosync@mit.edu.in", leaderCollege: "MIT Pune", track: "Sustainable & Clean Technology ♻️", idea: "Climate tracking system for renewable energy optimization.", status: "Pending", date: "2026-08-23T09:12:00.000Z" }
];

function initDashboard() {
  const searchInput = document.getElementById('db-search');
  const trackFilter = document.getElementById('db-track-filter');
  const seedBtn = document.getElementById('db-seed-btn');
  const resetBtn = document.getElementById('db-reset-btn');
  const adminToggle = document.getElementById('db-admin-toggle');

  if (!searchInput) return;

  let teams = JSON.parse(localStorage.getItem('innohack_proposals')) || [];
  let adminMode = false;

  function saveTeams() {
    localStorage.setItem('innohack_proposals', JSON.stringify(teams));
    renderTable();
    updateStats();
  }

  function updateStats() {
    if (document.getElementById('stat-total')) document.getElementById('stat-total').innerText = teams.length;
    if (document.getElementById('stat-ai')) document.getElementById('stat-ai').innerText = teams.filter(t => t.track.includes("AI") || t.track.includes("Robotics")).length;
    if (document.getElementById('stat-iot')) document.getElementById('stat-iot').innerText = teams.filter(t => t.track.includes("Automation") || t.track.includes("Manufacturing")).length;
    if (document.getElementById('stat-web3')) document.getElementById('stat-web3').innerText = teams.filter(t => t.track.includes("Green") || t.track.includes("Clean") || t.track.includes("Sustainable")).length;
    if (document.getElementById('stat-approved')) document.getElementById('stat-approved').innerText = teams.filter(t => t.status === "Approved").length;
  }

  function renderTable() {
    const tableBody = document.getElementById('db-table-body');
    const emptyState = document.getElementById('db-empty-state');
    if (!tableBody) return;

    tableBody.innerHTML = '';
    
    const query = searchInput.value.toLowerCase().trim();
    const track = trackFilter.value;

    const filtered = teams.filter(t => {
      const matchesSearch = t.teamName.toLowerCase().includes(query) || 
                            t.leaderEmail.toLowerCase().includes(query) || 
                            t.leaderName.toLowerCase().includes(query);
      const matchesTrack = track === 'all' || t.track === track;
      return matchesSearch && matchesTrack;
    });

    if (filtered.length === 0) {
      emptyState.classList.remove('hidden');
    } else {
      emptyState.classList.add('hidden');
    }

    const thActions = document.getElementById('th-actions');
    if (thActions) {
      thActions.innerText = adminMode ? "Actions" : "Date Registered";
    }

    filtered.forEach(team => {
      const tr = document.createElement('tr');
      tr.className = 'border-b border-parchmentBorder hover:bg-parchment/60 transition';

      const abstractLink = team.github ? `<a href="${team.github}" target="_blank" class="inline-flex items-center gap-1 text-[11px] text-terracotta hover:underline mt-1 font-mono font-bold interactive-hover"><i data-lucide="layers" class="w-3 h-3"></i> View Abstract</a>` : '<span class="text-[10px] text-retroTeal/50 block mt-1">No abstract uploaded</span>';
      
      const teamDetails = `
        <td class="py-4 px-6">
          <div class="font-bold text-retroTeal font-syne">${escapeHTML(team.teamName)}</div>
          <div class="text-xs text-retroTeal/70 mt-0.5">Size: ${team.size} members</div>
          ${abstractLink}
        </td>
      `;

      let badgeTrackColor = "text-retroTeal bg-blue-100 border-blue-300";
      if (team.track.includes("Robotics") || team.track.includes("Automation")) badgeTrackColor = "text-purple-800 bg-purple-100 border-purple-300";
      if (team.track.includes("AI") || team.track.includes("Systems")) badgeTrackColor = "text-orange-800 bg-orange-100 border-orange-300";
      if (team.track.includes("Green") || team.track.includes("Clean") || team.track.includes("Sustainable")) badgeTrackColor = "text-emerald-800 bg-emerald-100 border-emerald-300";
      if (team.track.includes("Open")) badgeTrackColor = "text-cyan-800 bg-cyan-100 border-cyan-300";

      const trackCol = `
        <td class="py-4 px-6">
          <span class="px-2.5 py-1 rounded-md text-xs font-mono font-bold border ${badgeTrackColor}">
            ${team.track}
          </span>
          <div class="text-xs text-retroTeal/70 mt-2 max-w-[200px] truncate" title="${escapeHTML(team.idea)}">
            ${escapeHTML(team.idea)}
          </div>
        </td>
      `;

      const leaderCol = `
        <td class="py-4 px-6">
          <div class="text-retroTeal font-bold">${escapeHTML(team.leaderName)}</div>
          <div class="text-xs text-retroTeal/60 mt-0.5">${escapeHTML(team.leaderEmail)}</div>
          <div class="text-[11px] text-retroTeal/80 mt-1 font-mono font-medium">${escapeHTML(team.leaderCollege)}</div>
        </td>
      `;

      let badgeStatusColor = "bg-amber-100 text-amber-900 border-amber-300";
      if (team.status === "Approved") badgeStatusColor = "bg-emerald-100 text-emerald-900 border-emerald-300";
      if (team.status === "In Review") badgeStatusColor = "bg-cyan-100 text-cyan-900 border-cyan-300";
      
      const statusCol = `
        <td class="py-4 px-6 text-center">
          <span class="px-2.5 py-1 rounded-full text-xs font-mono font-bold border ${badgeStatusColor}">
            ${team.status}
          </span>
        </td>
      `;

      let actionsCol = "";
      if (adminMode) {
        actionsCol = `
          <td class="py-4 px-6 text-right">
            <div class="flex items-center justify-end gap-1.5">
              <button class="px-2.5 py-1 bg-emerald-700 text-white rounded text-[10px] font-bold hover:bg-emerald-800 transition interactive-hover action-approve-btn">
                Approve
              </button>
              <button class="px-2.5 py-1 bg-red-700 text-white rounded text-[10px] font-bold hover:bg-red-800 transition interactive-hover action-delete-btn">
                Delete
              </button>
            </div>
          </td>
        `;
      } else {
        const regDate = new Date(team.date).toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        });
        actionsCol = `
          <td class="py-4 px-6 text-right text-xs text-retroTeal/60 font-mono font-bold">
            ${regDate}
          </td>
        `;
      }

      tr.innerHTML = teamDetails + trackCol + leaderCol + statusCol + actionsCol;

      if (adminMode) {
        tr.querySelector('.action-approve-btn').addEventListener('click', () => {
          team.status = team.status === "Approved" ? "In Review" : "Approved";
          saveTeams();
          showCustomAlert(`Status updated for ${team.teamName}`, "success");
        });
        tr.querySelector('.action-delete-btn').addEventListener('click', () => {
          teams = teams.filter(t => t.teamName !== team.teamName);
          saveTeams();
          showCustomAlert(`Deleted team ${team.teamName}`, "error");
        });
      }

      tableBody.appendChild(tr);
    });

    initIcons();
  }

  searchInput.addEventListener('input', renderTable);
  trackFilter.addEventListener('change', renderTable);

  seedBtn.addEventListener('click', () => {
    let added = 0;
    mockSeedTeams.forEach(seed => {
      if (!teams.some(t => t.teamName.toLowerCase() === seed.teamName.toLowerCase())) {
        teams.push({ ...seed, date: new Date().toISOString() });
        added++;
      }
    });

    if (added > 0) {
      saveTeams();
      showCustomAlert(`Seeded ${added} teams into registry.`, "success");
    } else {
      showCustomAlert("Teams already seeded.", "warning");
    }
  });

  resetBtn.addEventListener('click', () => {
    teams = [];
    saveTeams();
    showCustomAlert("Proposals cleared.", "success");
  });

  adminToggle.addEventListener('click', () => {
    adminMode = !adminMode;
    if (adminMode) {
      adminToggle.className = 'flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-500/60 bg-red-900/40 text-[10px] font-mono text-red-300 shadow-[0_0_10px_rgba(239,68,68,0.2)] transition interactive-hover';
      showCustomAlert("Admin control protocol active.", "success");
    } else {
      adminToggle.className = 'flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-500/20 bg-red-950/20 text-[10px] font-mono text-red-400 hover:bg-red-900/35 transition interactive-hover';
      showCustomAlert("Admin mode locked.", "warning");
    }
    renderTable();
  });

  updateStats();
  renderTable();

  window.handleRegistration = function(e) {
    e.preventDefault();
    
    const teamName = document.getElementById('reg-team-name').value.trim();
    const size = parseInt(document.getElementById('reg-team-size').value);
    const github = document.getElementById('reg-team-github').value.trim();
    
    const leaderName = document.getElementById('reg-leader-name').value.trim();
    const leaderEmail = document.getElementById('reg-leader-email').value.trim();
    const leaderCollege = document.getElementById('reg-leader-college').value.trim();

    const track = document.getElementById('reg-track').value;
    const idea = document.getElementById('reg-idea').value.trim();

    if (teams.some(t => t.teamName.toLowerCase() === teamName.toLowerCase())) {
      showCustomAlert("Team Name already exists in registry!", "error");
      return;
    }

    const newTeam = {
      teamName,
      size,
      github, // maps to proposal abstract link
      leaderName,
      leaderEmail,
      leaderCollege,
      track,
      idea,
      status: "Pending",
      date: new Date().toISOString()
    };

    teams.push(newTeam);
    saveTeams();

    document.getElementById('hack-form').reset();
    window.closeModal();

    showCustomAlert("Proposal uploaded successfully! Abstract screening initiated.", "success");
  };
}

function showCustomAlert(msg, type = "success") {
  const oldToast = document.getElementById('cyber-toast');
  if (oldToast) oldToast.remove();

  const toast = document.createElement('div');
  toast.id = 'cyber-toast';
  
  let borderGlowColor = "border-cyberCyan/45 shadow-[0_0_20px_rgba(0,245,255,0.18)]";
  let iconMarkup = '<i data-lucide="check" class="text-cyberCyan w-5 h-5"></i>';
  
  if (type === "error") {
    borderGlowColor = "border-red-500/45 shadow-[0_0_20px_rgba(239,68,68,0.18)]";
    iconMarkup = '<i data-lucide="x" class="text-red-400 w-5 h-5"></i>';
  } else if (type === "warning") {
    borderGlowColor = "border-amber-500/45 shadow-[0_0_20px_rgba(245,158,11,0.18)]";
    iconMarkup = '<i data-lucide="info" class="text-amber-400 w-5 h-5"></i>';
  }

  toast.className = `fixed bottom-8 right-8 z-[9999] glass-card px-5 py-4 rounded-2xl flex items-center gap-3 border ${borderGlowColor} max-w-sm transition-all duration-300 transform translate-y-12 opacity-0`;
  toast.innerHTML = `
    <div class="flex-shrink-0">
      ${iconMarkup}
    </div>
    <div class="text-sm font-medium text-slate-100">${escapeHTML(msg)}</div>
  `;

  document.body.appendChild(toast);
  initIcons();

  setTimeout(() => {
    toast.classList.remove('translate-y-12', 'opacity-0');
  }, 10);

  setTimeout(() => {
    toast.classList.add('translate-y-12', 'opacity-0');
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 4000);
}

function escapeHTML(str) {
  return str.replace(/[&<>'"]/g, 
    tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag)
  );
}



// FAQ Accordion toggles with transition support
function initFaqs() {
  const buttons = document.querySelectorAll('.faq-btn');

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const content = btn.nextElementSibling;
      const icon = btn.querySelector('.faq-icon');
      
      const isOpen = content.classList.contains('active-faq');

      if (!isOpen) {
        // Expand
        content.classList.add('active-faq');
        content.style.maxHeight = content.scrollHeight + 'px';
        content.style.opacity = '1';
        content.style.paddingBottom = '1.5rem';
        if (icon) {
          icon.style.transform = 'rotate(180deg)';
          icon.style.transition = 'transform 0.3s ease';
        }
      } else {
        // Collapse
        content.classList.remove('active-faq');
        content.style.maxHeight = '0px';
        content.style.opacity = '0';
        content.style.paddingBottom = '0px';
        if (icon) {
          icon.style.transform = 'rotate(0deg)';
        }
      }
    });
  });
}
