"use client";

import NProgress from "nprogress";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useSyncExternalStore,
} from "react";
import { usePathname } from "next/navigation";

type NavigationProgressContextValue = {
  done: () => void;
  start: () => void;
};

const NavigationProgressContext =
  createContext<NavigationProgressContextValue | null>(null);

const COMPLETE_DELAY_MS = 120;
const LOCATION_CHANGE_EVENT = "siana-pro-locationchange";

function isModifiedEvent(event: MouseEvent) {
  return event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
}

function isSameRoute(url: URL) {
  return (
    url.pathname === window.location.pathname &&
    url.search === window.location.search
  );
}

function subscribeToLocationChanges(onStoreChange: () => void) {
  window.addEventListener("popstate", onStoreChange);
  window.addEventListener(LOCATION_CHANGE_EVENT, onStoreChange);

  return () => {
    window.removeEventListener("popstate", onStoreChange);
    window.removeEventListener(LOCATION_CHANGE_EVENT, onStoreChange);
  };
}

function useWindowSearch() {
  return useSyncExternalStore(
    subscribeToLocationChanges,
    () => window.location.search,
    () => "",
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
  const search = useWindowSearch();
  const routeKey = `${pathname}${search}`;
  const doneTimeoutRef = useRef<number | null>(null);

  const clearDoneTimeout = useCallback(() => {
    if (doneTimeoutRef.current !== null) {
      window.clearTimeout(doneTimeoutRef.current);
      doneTimeoutRef.current = null;
    }
  }, []);

  const start = useCallback(() => {
    clearDoneTimeout();
    NProgress.start();
  }, [clearDoneTimeout]);

  const done = useCallback(() => {
    clearDoneTimeout();
    doneTimeoutRef.current = window.setTimeout(() => {
      NProgress.done();
      doneTimeoutRef.current = null;
    }, COMPLETE_DELAY_MS);
  }, [clearDoneTimeout]);

  useEffect(() => {
    NProgress.configure({
      easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      minimum: 0.12,
      showSpinner: false,
      speed: 280,
      trickleSpeed: 150,
    });

    return () => {
      clearDoneTimeout();
      NProgress.done(true);
    };
  }, [clearDoneTimeout]);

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
      if (anchor.hasAttribute("download") || anchor.dataset.noLoader === "true")
        return false;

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
    const originalReplaceState = window.history.replaceState.bind(
      window.history,
    );

    window.history.pushState = function pushState(data, unused, url) {
      originalPushState(data, unused, url);
      // Defer setState calls so they don't run inside React's useInsertionEffect
      queueMicrotask(() => {
        window.dispatchEvent(new Event(LOCATION_CHANGE_EVENT));
      });
      if (shouldTrackHistoryUrl(url)) {
        queueMicrotask(start);
      }
    };

    window.history.replaceState = function replaceState(data, unused, url) {
      originalReplaceState(data, unused, url);
      // Defer setState calls so they don't run inside React's useInsertionEffect
      queueMicrotask(() => {
        window.dispatchEvent(new Event(LOCATION_CHANGE_EVENT));
      });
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

  const value = useMemo(() => ({ done, start }), [done, start]);

  return (
    <NavigationProgressContext.Provider value={value}>
      {children}
    </NavigationProgressContext.Provider>
  );
}
