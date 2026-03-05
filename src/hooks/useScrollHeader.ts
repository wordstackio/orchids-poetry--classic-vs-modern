import { useState, useEffect } from "react";

export function useScrollHeader(disabled: boolean = false) {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const controlHeader = () => {
      if (typeof window !== "undefined") {
        if (disabled) {
          setIsVisible(true);
          return;
        }

        if (window.scrollY > lastScrollY) {
          // scrolling down
          setIsVisible(false);
        } else {
          // scrolling up
          setIsVisible(true);
        }

        // Always show at the very top
        if (window.scrollY < 20) {
          setIsVisible(true);
        }

        setLastScrollY(window.scrollY);
      }
    };

    window.addEventListener("scroll", controlHeader);
    return () => {
      window.removeEventListener("scroll", controlHeader);
    };
  }, [lastScrollY, disabled]);

  return isVisible;
}
