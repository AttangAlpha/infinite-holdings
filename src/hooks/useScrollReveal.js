import { useEffect, useRef, useState } from "react";

export function useScrollReveal(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, visible, className: visible ? "reveal in" : "reveal" };
}

export function useCountUp(target, duration = 2000, start = false) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return;
    let startTs;
    const anim = (ts) => {
      if (!startTs) startTs = ts;
      const prog = Math.min((ts - startTs) / duration, 1);
      const eased = 1 - Math.pow(1 - prog, 3);
      setValue(Math.floor(eased * target));
      if (prog < 1) requestAnimationFrame(anim);
    };
    requestAnimationFrame(anim);
  }, [target, duration, start]);

  return value;
}
