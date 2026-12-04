import { useEffect } from "react";

/**
 * [data-reveal] 요소를 스크롤로 화면에 들어올 때 순서대로 나타냅니다.
 * enabled(인트로 종료)가 true가 된 뒤, 히어로 등장 애니메이션이 끝날 때까지
 * 기다렸다가 관찰을 시작합니다.
 */
export default function useReveal(enabled, startDelay = 1800, scopeRef, viewportPosition) {
  useEffect(() => {
    if (!enabled) return;
    let io;
    const selector = "[data-reveal]:not(.is-revealed)";
    const observe = () => {
      const elements = (scopeRef?.current ?? document).querySelectorAll(selector);
      if (!("IntersectionObserver" in window)) {
        elements.forEach((element) => element.classList.add("is-revealed"));
        return;
      }
      io?.disconnect();
      const bottomMargin = viewportPosition === undefined
        ? "-8%"
        : `${-Math.round(document.documentElement.clientHeight * (1 - viewportPosition))}px`;
      io = new IntersectionObserver(
        (entries) =>
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-revealed");
            io.unobserve(entry.target);
          }),
        { threshold: viewportPosition === undefined ? 0.15 : 0, rootMargin: `0px 0px ${bottomMargin} 0px` },
      );
      elements.forEach((element) => io.observe(element));
    };
    const timer = setTimeout(() => {
      observe();
      if (viewportPosition !== undefined) window.addEventListener("resize", observe);
    }, startDelay);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", observe);
      io?.disconnect();
    };
  }, [enabled, startDelay, scopeRef, viewportPosition]);
}
