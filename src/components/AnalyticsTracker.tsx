import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { trackPageView, trackEvent } from '../lib/analyticsTracker';

export const AnalyticsTracker: React.FC = () => {
  const location = useLocation();
  const reportedScrollMilestones = useRef<Set<number>>(new Set());

  // 1. Track route changes
  useEffect(() => {
    if (location.pathname.startsWith('/admin')) return;

    trackPageView(location.pathname);
    reportedScrollMilestones.current.clear();
  }, [location.pathname]);

  // 2. Global click listener for all interactive elements
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (typeof window !== 'undefined' && window.location.pathname.startsWith('/admin')) {
        return;
      }

      const target = e.target as HTMLElement | null;
      if (!target) return;

      // Find closest interactive element
      const interactiveEl = target.closest<HTMLElement>(
        'a, button, [role="button"], input[type="submit"], input[type="button"], [data-track]'
      );

      if (!interactiveEl) return;

      // Check if it should be ignored (e.g. admin UI or internal toggles)
      if (interactiveEl.getAttribute('data-no-track') === 'true') return;

      // Extract meaningful label
      const customTrack = interactiveEl.getAttribute('data-track');
      const ariaLabel = interactiveEl.getAttribute('aria-label');
      const title = interactiveEl.getAttribute('title');
      const text = interactiveEl.innerText?.trim().slice(0, 50);
      const href = (interactiveEl as HTMLAnchorElement).href;

      // Determine nearest section name or id
      const sectionEl = interactiveEl.closest<HTMLElement>('section, main > div, [id]');
      const sectionName = sectionEl?.getAttribute('id') || sectionEl?.tagName.toLowerCase() || 'page';

      let label = customTrack || ariaLabel || title || text || (href ? 'Link' : 'Button');
      label = label.replace(/\s+/g, ' ').trim();

      // Avoid logging purely empty or gigantic text
      if (!label || label.length > 80) {
        label = `Button in #${sectionName}`;
      }

      let type: any = 'click';
      if (href && (href.includes('wa.me') || href.includes('whatsapp'))) {
        type = 'whatsapp_click';
        label = `WhatsApp Chat: ${label}`;
      } else if (href && (href.includes('github.com') || href.includes('linkedin.com'))) {
        type = 'social_click';
        label = `Social Link: ${label} (${new URL(href).hostname})`;
      } else if (/cv|resume/i.test(label) || /cv|resume/i.test(href || '')) {
        type = /download/i.test(label) ? 'cv_download' : 'cv_view';
      }

      trackEvent(type, label, {
        section: sectionName,
        tag: interactiveEl.tagName.toLowerCase(),
        href: href ? href.slice(0, 100) : undefined
      });
    };

    document.addEventListener('click', handleClick, { capture: true });
    return () => {
      document.removeEventListener('click', handleClick, { capture: true });
    };
  }, []);

  // 3. Scroll depth tracker (25%, 50%, 75%, 100%)
  useEffect(() => {
    let scrollTimeout: any = null;

    const handleScroll = () => {
      if (typeof window !== 'undefined' && window.location.pathname.startsWith('/admin')) {
        return;
      }

      if (scrollTimeout) clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (scrollHeight <= 0) return;

        const percentage = Math.min(100, Math.round((scrollTop / scrollHeight) * 100));
        const milestones = [25, 50, 75, 100];

        for (const milestone of milestones) {
          if (percentage >= milestone && !reportedScrollMilestones.current.has(milestone)) {
            reportedScrollMilestones.current.add(milestone);
            trackEvent('scroll', `Scrolled ${milestone}% of ${window.location.pathname === '/' ? 'Home' : window.location.pathname}`, {
              milestone,
              page: window.location.pathname
            });
          }
        }
      }, 400);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollTimeout) clearTimeout(scrollTimeout);
    };
  }, []);

  return null;
};
export default AnalyticsTracker;

