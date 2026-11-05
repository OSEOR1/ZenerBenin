import { useEffect, useRef, useState } from 'react';

// Groupe les milliers avec une espace normale (fr-FR utilise des espaces
// insécables fines, presque invisibles dans certaines polices).
const THIN_SPACES = new RegExp('[' + String.fromCharCode(0x202f, 0x00a0) + ']', 'g');

function formatNumber(n) {
  return n.toLocaleString('fr-FR').replace(THIN_SPACES, ' ');
}

function Counter({ target, prefix = '' }) {
  const [value, setValue] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !started.current) {
            started.current = true;

            const numericTarget = Number(target);
            const increment = numericTarget / 200;
            let current = 0;

            const step = () => {
              current += increment;
              if (current < numericTarget) {
                setValue(Math.ceil(current));
                requestAnimationFrame(step);
              } else {
                setValue(numericTarget);
              }
            };

            step();
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span className="counter" ref={ref}>
      {prefix}
      {formatNumber(value)}
    </span>
  );
}

export default Counter;
