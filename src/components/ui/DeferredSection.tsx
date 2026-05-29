"use client";

import {
  useEffect,
  useRef,
  useState,
  type ComponentType,
} from "react";
import {
  homeSectionLoaders,
  type HomeSectionKey,
} from "@/lib/lazy-sections";

interface DeferredSectionProps {
  section: HomeSectionKey;
  minHeight?: string;
  rootMargin?: string;
}

/**
 * Loads a section chunk only when it nears the viewport (reduces initial JS parse/execute).
 */
export default function DeferredSection({
  section,
  minHeight = "160px",
  rootMargin = "280px 0px",
}: DeferredSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [Section, setSection] = useState<ComponentType | null>(null);

  useEffect(() => {
    const element = containerRef.current;
    if (!element || Section) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          return;
        }
        observer.disconnect();
        void homeSectionLoaders[section]().then((mod) =>
          setSection(() => mod.default),
        );
      },
      { rootMargin },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [section, Section, rootMargin]);

  return (
    <div ref={containerRef} style={Section ? undefined : { minHeight }}>
      {Section ? <Section /> : null}
    </div>
  );
}
