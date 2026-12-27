import './styles/main.css';
import { AudioEngine } from './audio/AudioEngine';
import { GameController } from './game/GameController';
import { NewtonRenderer } from './graphics/NewtonRenderer';
import { UIManager } from './ui/UIManager';

async function bootstrap(): Promise<void> {
  const webglMount = document.getElementById('webgl-mount');
  const uiLayer = document.getElementById('ui-layer');
  if (!webglMount || !uiLayer) {
    throw new Error('Missing #webgl-mount or #ui-layer container in index.html');
  }

  const renderer = new NewtonRenderer();
  const audio = new AudioEngine();
  const controller = new GameController(renderer, audio, webglMount);

  await controller.start();
  const ui = new UIManager(uiLayer, controller);

  const handleResize = () => {
    renderer.resize(window.innerWidth, window.innerHeight);
  };
  window.addEventListener('resize', handleResize);
  handleResize();

  // Prevent accidental pinch-zoom / browser swipe-back gestures on mobile
  window.addEventListener(
    'gesturestart',
    (e) => {
      e.preventDefault();
    },
    { passive: false }
  );

  // Register PWA Service Worker cleanly in production builds
  if (import.meta.env.PROD && 'serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {
        // Ignore SW registration failure in restricted contexts
      });
    });
  }

  let lastTime = performance.now();
  const tick = (now: number) => {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
    lastTime = now;
    controller.stepFrame(dt);
    ui.updateCalloutsOverlay();
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

void bootstrap();
