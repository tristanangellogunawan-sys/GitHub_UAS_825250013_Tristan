import React, { useEffect } from 'react';
import { ORIGINAL_PAGE_RESOURCES, ORIGINAL_PAGE_SCRIPTS } from '../data/resourceHalaman.js';

const loadedScripts = new Map();
function loadScript(src) {
  if (loadedScripts.has(src)) return loadedScripts.get(src);
  const promise = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.async = false;
    script.onload = resolve;
    script.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.body.appendChild(script);
  });
  loadedScripts.set(src, promise);
  return promise;
}

export default function PageRuntime({ pageKey }) {
  useEffect(() => {
    let cancelled = false;
    const addedLinks = [];
    const addedInline = [];
    const cssResources = ORIGINAL_PAGE_RESOURCES[pageKey] || [];
    const jsResources = ORIGINAL_PAGE_SCRIPTS[pageKey] || [];

    const loadStyles = async () => {
      for (const item of cssResources) {
        if (cancelled) return;
        if (item.type === 'inline') {
          const style = document.createElement('style');
          style.dataset.tripzapOriginal = pageKey;
          style.textContent = item.code;
          document.head.appendChild(style);
          addedInline.push(style);
        } else {
          const link = document.createElement('link');
          link.rel = 'stylesheet';
          link.href = item.href;
          link.media = item.media || 'all';
          link.dataset.tripzapOriginal = pageKey;
          document.head.appendChild(link);
          addedLinks.push(link);
          await new Promise((resolve) => {
            link.onload = resolve;
            link.onerror = resolve;
          });
        }
      }
    };

    const loadScripts = async () => {
      for (const item of jsResources) {
        if (cancelled) return;
        if (item.type === 'src') {
          try { await loadScript(item.src); } catch (error) { console.warn(error.message); }
        } else if (item.type === 'inline') {
          const script = document.createElement('script');
          script.textContent = item.code;
          script.dataset.tripzapOriginal = pageKey;
          document.body.appendChild(script);
          addedInline.push(script);
        }
      }
    };

    loadStyles().then(loadScripts).then(() => {
      if (cancelled) return;
      const $ = window.jQuery;
      if ($ && $.fn && $.fn.slick) {
        $('.dreamit-slick-slider .default-slider').each(function () {
          const slider = $(this);
          if (!slider.hasClass('slick-initialized')) {
            slider.slick({
              dots: false,
              infinite: true,
              centerMode: true,
              autoplay: true,
              autoplaySpeed: 7000,
              slidesToShow: 1,
              slidesToScroll: 1,
              centerPadding: '0',
              arrows: true,
              speed: 900,
              pauseOnHover: true,
              responsive: [{ breakpoint: 769, settings: { arrows: false } }],
            });
          }
        });
      }
      if (window.WOW) {
        try { new window.WOW().init(); } catch (error) { console.warn('WOW animation:', error); }
      }
      if (window.elementorFrontend && typeof window.elementorFrontend.init === 'function') {
        try { window.elementorFrontend.init(); } catch (error) { console.warn('Elementor init:', error); }
      }
      window.dispatchEvent(new Event('resize'));
    }).catch((error) => console.warn('Tripzap page resources:', error));
    return () => {
      cancelled = true;
      addedLinks.forEach((node) => node.remove());
      addedInline.forEach((node) => node.remove());
    };
  }, [pageKey]);
  return null;
}
