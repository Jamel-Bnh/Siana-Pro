"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { usePathname, useSearchParams } from "next/navigation";

type NavigationProgressContextValue = {
  done: () => void;
  start: () => void;
};

const NavigationProgressContext =
  createContext<NavigationProgressContextValue | null>(null);

const INITIAL_PROGRESS = 12;
const MAX_PROGRESS_BEFORE_COMPLETE = 92;
const TRICKLE_INTERVAL_MS = 160;
const HIDE_DELAY_MS = 220;

function isModifiedEvent(event: MouseEvent) {
  return event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
}

function isSameRoute(url: URL) {
  return (
    url.pathname === window.location.pathname &&
    url.search === window.location.search
  );
}

export function useNavigationProgress() {
  const context = useContext(NavigationProgressContext);

  if (!context) {
    throw new Error(
      "useNavigationProgress must be used within NavigationProgressProvider",
    );
  }

  return context;
}

export default function NavigationProgressProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const routeKey = `${pathname}?${searchParams.toString()}`;
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);
  const trickleIntervalRef = useRef<number | null>(null);
  const hideTimeoutRef = useRef<number | null>(null);
  const activeRef = useRef(false);

  const stopTrickling = useCallback(() => {
    if (trickleIntervalRef.current !== null) {
      window.clearInterval(trickleIntervalRef.current);
      trickleIntervalRef.current = null;
    }
  }, []);

  const clearHideTimeout = useCallback(() => {
    if (hideTimeoutRef.current !== null) {
      window.clearTimeout(hideTimeoutRef.current);
      hideTimeoutRef.current = null;
    }
  }, []);

  const start = useCallback(() => {
    clearHideTimeout();
    setVisible(true);
    activeRef.current = true;

    setProgress((current) =>
      current > 0 ? Math.max(current, INITIAL_PROGRESS) : INITIAL_PROGRESS,
    );

    if (trickleIntervalRef.current === null) {
      trickleIntervalRef.current = window.setInterval(() => {
        setProgress((current) => {
          if (current >= MAX_PROGRESS_BEFORE_COMPLETE) {
            return current;
          }

          const remaining = MAX_PROGRESS_BEFORE_COMPLETE - current;
          const nextStep = Math.max(remaining * 0.12, 1.5);

          return Math.min(current + nextStep, MAX_PROGRESS_BEFORE_COMPLETE);
        });
      }, TRICKLE_INTERVAL_MS);
    }
  }, [clearHideTimeout]);

  const done = useCallback(() => {
    if (!activeRef.current && progress === 0) {
      return;
    }

    activeRef.current = false;
    stopTrickling();
    clearHideTimeout();
    setProgress(100);

    hideTimeoutRef.current = window.setTimeout(() => {
      setVisible(false);
      setProgress(0);
    }, HIDE_DELAY_MS);
  }, [clearHideTimeout, progress, stopTrickling]);

  useEffect(() => {
    return () => {
      stopTrickling();
      clearHideTimeout();
    };
  }, [clearHideTimeout, stopTrickling]);

  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      done();
    });

    return () => {
      window.cancelAnimationFrame(frameId);
    };
  }, [done, routeKey]);

  useEffect(() => {
    const shouldTrackAnchor = (
      anchor: HTMLAnchorElement,
      event: MouseEvent,
    ) => {
      if (event.button !== 0 || isModifiedEvent(event)) return false;
      if (anchor.target && anchor.target !== "_self") return false;
      if (anchor.hasAttribute("download") || anchor.dataset.noLoader === "true") return false;

      const href = anchor.getAttribute("href");
      if (!href || href.startsWith("#")) return false;

      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return false;

      return !isSameRoute(url);
    };

    const handleDocumentClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const anchor = target.closest("a");
      if (!(anchor instanceof HTMLAnchorElement)) return;

      if (shouldTrackAnchor(anchor, event)) {
        start();
      }
    };

    const shouldTrackHistoryUrl = (url: string | URL | null | undefined) => {
      if (!url) return false;
      const nextUrl = new URL(url.toString(), window.location.href);
      return nextUrl.origin === window.location.origin && !isSameRoute(nextUrl);
    };

    const originalPushState = window.history.pushState.bind(window.history);
    const originalReplaceState = window.history.replaceState.bind(window.history);

    window.history.pushState = function pushState(data, unused, url) {
      originalPushState(data, unused, url);
      // Defer setState calls so they don't run inside React's useInsertionEffect
      if (shouldTrackHistoryUrl(url)) {
        queueMicrotask(start);
      }
    };

    window.history.replaceState = function replaceState(data, unused, url) {
      originalReplaceState(data, unused, url);
      // Defer setState calls so they don't run inside React's useInsertionEffect
      if (shouldTrackHistoryUrl(url)) {
        queueMicrotask(start);
      }
    };

    const handlePopState = () => {
      start();
    };

    document.addEventListener("click", handleDocumentClick, true);
    window.addEventListener("popstate", handlePopState);

    return () => {
      document.removeEventListener("click", handleDocumentClick, true);
      window.removeEventListener("popstate", handlePopState);
      window.history.pushState = originalPushState;
      window.history.replaceState = originalReplaceState;
    };
  }, [start]);

  const value = useMemo(
    () => ({ done, start }),
    [done, start],
  );

  return (
    <NavigationProgressContext.Provider value={value}>
      <div className="pointer-events-none fixed inset-x-0 top-0 z-100 h-0.75">
        <div
          aria-hidden="true"
          className="h-full origin-left rounded-r-full bg-linear-to-r from-[#1D4ED8] via-[#3B82F6] to-[#F28C28] shadow-[0_0_18px_rgba(37,99,235,0.55)] transition-[transform,opacity] duration-200 ease-out"
          style={{
            opacity: visible ? 1 : 0,
            transform: `scaleX(${progress / 100})`,
          }}
        />
      </div>

      {children}
    </NavigationProgressContext.Provider>
  );
}