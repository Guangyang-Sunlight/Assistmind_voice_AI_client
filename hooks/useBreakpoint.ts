import { useEffect, useState } from "react";

// Tailwind's default breakpoints in px
const breakpoints: Record<string, number> = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
};

export function useBelowBreakpoint(
  breakpoint: keyof typeof breakpoints | number
) {
  const bp =
    typeof breakpoint === "number" ? breakpoint : breakpoints[breakpoint];
  const [isBelow, setIsBelow] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < bp : false
  );

  useEffect(() => {
    const check = () => setIsBelow(window.innerWidth < bp);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, [bp]);

  return isBelow;
}
