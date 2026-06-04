import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';

import Layout from './components/Layout';
import { getFormulaMotion } from './ambientMotion';
import FaqPage from './pages/FaqPage';
import HomePage from './pages/HomePage';
import ResearchPage from './pages/ResearchPage';

// Какой фоновый рисунок показывать на каждой странице.
function getAmbientMode(pathname) {
  if (pathname === '/') {
    return 'formula';
  }

  if (pathname === '/research') {
    return 'binocular';
  }

  return 'none';
}

// Возвращает анимацию формулы в спокойное состояние (по умолчанию).
function resetFormulaMotion(root) {
  root.style.setProperty('--scroll-progress', '0');
  root.style.setProperty('--scroll-shift', '0px');
  root.style.setProperty('--scroll-tilt', '0deg');
  root.style.setProperty('--scroll-rotate', '0deg');
  root.style.setProperty('--scroll-wave', '0px');
  root.style.setProperty('--formula-x', '58vw');
  root.style.setProperty('--formula-y', '20vh');
}

// Запрос «пользователь просит меньше анимации».
// В тестовой среде matchMedia может отсутствовать — тогда возвращаем null.
function getReducedMotionQuery() {
  if (typeof window.matchMedia !== 'function') {
    return null;
  }

  return window.matchMedia('(prefers-reduced-motion: reduce)');
}

function NotFoundPage() {
  return (
    <section className="page-intro" data-reveal>
      <p className="eyebrow">Навигация</p>
      <h1>Страница не найдена.</h1>
      <p className="page-copy">
        Этот раздел еще не подготовлен. Для примера сайта доступны главная, исследования и FAQ.
      </p>
    </section>
  );
}

export default function App() {
  const location = useLocation();
  const ambientMode = getAmbientMode(location.pathname);

  // Помечаем body текущим режимом фона — по нему работают стили.
  useEffect(() => {
    document.body.dataset.ambient = ambientMode;

    return () => {
      delete document.body.dataset.ambient;
    };
  }, [ambientMode]);

  // Двигаем фоновую формулу при прокрутке (только на главной странице).
  useEffect(() => {
    const root = document.documentElement;
    const reducedMotion = getReducedMotionQuery();

    // Не главная страница или пользователь просит меньше анимации — сбрасываем и выходим.
    if (ambientMode !== 'formula' || (reducedMotion && reducedMotion.matches)) {
      resetFormulaMotion(root);
      return undefined;
    }

    let frameId = 0;

    const updateMotion = () => {
      const motion = getFormulaMotion({
        scrollY: window.scrollY,
        viewportHeight: window.innerHeight,
        scrollHeight: document.documentElement.scrollHeight,
        viewportWidth: window.innerWidth
      });

      root.style.setProperty('--scroll-progress', motion.progress.toFixed(4));
      root.style.setProperty('--scroll-shift', `${motion.shiftPx.toFixed(2)}px`);
      root.style.setProperty('--scroll-tilt', `${motion.tiltDeg.toFixed(2)}deg`);
      root.style.setProperty('--scroll-rotate', `${motion.rotateDeg.toFixed(2)}deg`);
      root.style.setProperty('--scroll-wave', `${motion.wavePx.toFixed(2)}px`);
      root.style.setProperty('--formula-x', `${motion.xVw.toFixed(2)}vw`);
      root.style.setProperty('--formula-y', `${motion.yVh.toFixed(2)}vh`);
      frameId = 0;
    };

    // На каждый скролл планируем не больше одного пересчёта за кадр.
    const handleScroll = () => {
      if (frameId === 0) {
        frameId = window.requestAnimationFrame(updateMotion);
      }
    };

    updateMotion();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);

    // Реакция на переключение «уменьшить движение» прямо во время просмотра.
    const handlePreferenceChange = (event) => {
      if (event.matches) {
        resetFormulaMotion(root);
      } else {
        handleScroll();
      }
    };

    if (reducedMotion) {
      reducedMotion.addEventListener('change', handlePreferenceChange);
    }

    return () => {
      if (frameId !== 0) {
        window.cancelAnimationFrame(frameId);
      }
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (reducedMotion) {
        reducedMotion.removeEventListener('change', handlePreferenceChange);
      }
    };
  }, [ambientMode]);

  // Плавное появление блоков по мере прокрутки.
  useEffect(() => {
    const nodes = document.querySelectorAll('[data-reveal]');

    // Если браузер не умеет IntersectionObserver — просто показываем всё сразу.
    if (!('IntersectionObserver' in window)) {
      nodes.forEach((node) => node.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.18,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    nodes.forEach((node, index) => {
      node.style.setProperty('--reveal-delay', `${index * 70}ms`);
      observer.observe(node);
    });

    return () => observer.disconnect();
  }, [location.pathname]);

  return (
    <Layout ambientMode={ambientMode}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/research" element={<ResearchPage />} />
        <Route path="/faq" element={<FaqPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Layout>
  );
}
