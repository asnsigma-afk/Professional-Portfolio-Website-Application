import { useRef } from "react";
import type { SectionName } from "@/lib/types";

// Keeps the old threshold argument so section components do not change.
// The active nav section is set by scroll position in the context provider.
// A plain ref avoids an IntersectionObserver and extra re-renders here.
export function useSectionInView(_sectionName: SectionName, _threshold = 0.2) {
  void _sectionName;
  void _threshold;
  const ref = useRef<HTMLElement>(null);

  return {
    ref,
  };
}
