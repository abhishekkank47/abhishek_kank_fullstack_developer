"use client";

import { useEffect } from "react";

export default function MotionKit() {
  useEffect(() => {
    const live =
      window.matchMedia("(prefers-reduced-motion: no-preference)").matches &&
      CSS.supports("animation-timeline: view()") &&
      CSS.supports("order: sibling-index()");
    if (!live) return;

    const root = document.documentElement;
    const cleanups: Array<() => void> = [];

    // Clone [data-8b-copies] elements (e.g. archives ledger magnifier copy)
    const createdCopies: Element[] = [];
    document.querySelectorAll("[data-8b-copies]").forEach((element) => {
      const [countStr, mode] = (element.getAttribute("data-8b-copies") || "").trim().split(/\s+/);
      const n = Math.max(0, parseInt(countStr, 10) || 0);
      const sources = mode === "children" ? Array.from(element.children) : [element];
      const cleanCopy = (copy: Element) => {
        copy.removeAttribute("data-8b-copies");
        copy.setAttribute("aria-hidden", "true");
        copy.setAttribute("inert", "");
        copy.classList.add("is-copy");
        [copy, ...Array.from(copy.querySelectorAll("[id]"))].forEach((node) => node.removeAttribute("id"));
        [copy, ...Array.from(copy.querySelectorAll("[data-8b-box]"))].forEach((node) => node.removeAttribute("data-8b-box"));
        copy.querySelectorAll("img").forEach((img) => {
          img.alt = "";
          img.removeAttribute("fetchpriority");
        });
        if (copy.tagName === "IMG") {
          (copy as HTMLImageElement).alt = "";
          copy.removeAttribute("fetchpriority");
        }
      };
      let anchor: Element = element;
      for (let k = 1; k <= n; k++) {
        const made = sources.map((source) => {
          const copy = source.cloneNode(true) as Element;
          cleanCopy(copy);
          (copy as HTMLElement).style.setProperty("--copy", String(k));
          return copy;
        });
        if (mode === "children") {
          element.append(...made);
          createdCopies.push(...made);
        } else {
          anchor.after(made[0]);
          anchor = made[0];
          createdCopies.push(made[0]);
        }
      }
    });
    cleanups.push(() => createdCopies.forEach((el) => el.remove()));

    // Smooth wheel scrolling on fine pointers using index.html exponential-decay lerp
    if (window.matchMedia("(pointer: fine)").matches) {
      let target = window.scrollY;
      let current = window.scrollY;
      let last = 0;
      let running = false;
      let rafId = 0;

      const hasScrollableParent = (node: EventTarget | null, dy: number): boolean => {
        let el = node instanceof Element ? node : null;
        for (; el && el !== document.body && el !== root; el = el.parentElement) {
          if (!/(auto|scroll)/.test(getComputedStyle(el).overflowY) || el.scrollHeight <= el.clientHeight) continue;
          if (dy > 0 ? el.scrollTop + el.clientHeight < el.scrollHeight - 1 : el.scrollTop > 0) return true;
        }
        return false;
      };

      const step = (now: number) => {
        current += (target - current) * (1 - Math.exp(-5.3 * Math.min(0.05, (now - last) / 1000)));
        last = now;
        if (Math.abs(target - current) < 0.5) current = target;
        window.scrollTo({ top: current, behavior: "instant" });
        if (current !== target) {
          rafId = window.requestAnimationFrame(step);
        } else {
          running = false;
        }
      };

      const onWheel = (event: WheelEvent) => {
        if (
          event.ctrlKey ||
          document.querySelector(":popover-open") ||
          Math.abs(event.deltaX) > Math.abs(event.deltaY) ||
          hasScrollableParent(event.target, event.deltaY)
        ) {
          return;
        }
        event.preventDefault();
        if (!running) target = current = window.scrollY;
        const unit = event.deltaMode === 1 ? 40 : event.deltaMode === 2 ? window.innerHeight : 1;
        target = Math.max(0, Math.min(root.scrollHeight - window.innerHeight, target + event.deltaY * unit * 0.95));
        if (!running) {
          running = true;
          last = performance.now();
          rafId = window.requestAnimationFrame(step);
        }
      };

      window.addEventListener("wheel", onWheel, { passive: false });
      cleanups.push(() => {
        window.removeEventListener("wheel", onWheel);
        if (rafId) window.cancelAnimationFrame(rafId);
      });
    }

    // Enter observer grouped by data-8b-enter threshold (default 88%)
    const enterGroups = new Map<number, Array<{ el: Element; toggle: boolean }>>();
    document.querySelectorAll("[data-8b-motion]").forEach((el) => {
      const attr = el.getAttribute("data-8b-enter") || "";
      const parsed = parseFloat(attr);
      const pct = !Number.isNaN(parsed) && parsed >= 0 && parsed <= 100 ? parsed : 88;
      const toggle = /\btoggle\b/.test(attr);
      const list = enterGroups.get(pct) || [];
      list.push({ el, toggle });
      enterGroups.set(pct, list);
    });

    enterGroups.forEach((items, pct) => {
      const toggleMap = new Map(items.map((item) => [item.el, item.toggle]));
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const toggle = toggleMap.get(entry.target);
            if (entry.isIntersecting || entry.boundingClientRect.top < (entry.rootBounds?.bottom ?? window.innerHeight)) {
              entry.target.classList.add("is-in");
              if (!toggle) observer.unobserve(entry.target);
            } else if (toggle) {
              entry.target.classList.remove("is-in");
            }
          });
        },
        { rootMargin: `0px 0px -${100 - pct}% 0px`, threshold: 0 }
      );
      items.forEach(({ el }) => observer.observe(el));
      cleanups.push(() => observer.disconnect());
    });

    // Off-screen loop pause observer toggling data-8b-off="true"
    const loopTargets = new Set<Element>();
    document
      .querySelectorAll('[data-8b-off], [data-8b-motion~="roll"] > [data-8b-items], #opening .opening__stamp')
      .forEach((el) => {
      loopTargets.add(el);
    });
    if (loopTargets.size > 0) {
      const loopObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.removeAttribute("data-8b-off");
          } else {
            entry.target.setAttribute("data-8b-off", "true");
          }
        });
      });
      loopTargets.forEach((el) => loopObserver.observe(el));
      cleanups.push(() => loopObserver.disconnect());
    }

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return null;
}
