"use client";

import type React from "react";
import VectorAdditionLecture from "./VectorAdditionLecture";
import BohrAtomLecture from "./BohrAtomLecture";
import DerivativeLabLecture from "./DerivativeLabLecture";
import MitosisLabLecture from "./MitosisLabLecture";

export interface BuiltinLectureComponentProps {
  lang: "bn" | "en";
}

export const LECTURE_COMPONENT_REGISTRY: Record<
  string,
  React.ComponentType<BuiltinLectureComponentProps>
> = {
  "phy-1-ch02-vector-lab": VectorAdditionLecture,
  "chem-1-ch02-bohr-atom": BohrAtomLecture,
  "math-1-ch09-derivative-lab": DerivativeLabLecture,
  "bio-1-ch02-mitosis-lab": MitosisLabLecture,
};

export function getLectureComponent(
  key: string
): React.ComponentType<BuiltinLectureComponentProps> | null {
  return LECTURE_COMPONENT_REGISTRY[key] || null;
}
