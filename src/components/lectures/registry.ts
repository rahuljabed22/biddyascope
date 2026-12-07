"use client";

import type React from "react";
import VectorAdditionLecture from "./VectorAdditionLecture";
import BohrAtomLecture from "./BohrAtomLecture";
import DerivativeLabLecture from "./DerivativeLabLecture";
import MitosisLabLecture from "./MitosisLabLecture";
import ChemCh3Lecture01 from "./courses/chemistry-1st/chapter-03/lecture-01/ChemCh3Lecture01";
import ChemCh3Lecture02 from "./courses/chemistry-1st/chapter-03/lecture-02/ChemCh3Lecture02";
import Phy2Ch1Lecture01 from "./courses/physics-2nd/chapter-01/lecture-01/Phy2Ch1Lecture01";
import Phy2Ch1Lecture02 from "./courses/physics-2nd/chapter-01/lecture-02/Phy2Ch1Lecture02";
import Chem2Ch1Lecture01 from "./courses/chemistry-2nd/chapter-01/lecture-01/Chem2Ch1Lecture01";

export interface BuiltinLectureComponentProps {
  lang: "bn" | "en";
}

export const LECTURE_COMPONENT_REGISTRY: Record<
  string,
  React.ComponentType<BuiltinLectureComponentProps>
> = {
  "chem-1-ch03-periodic-part1": ChemCh3Lecture01,
  "chem-1-ch03-sblock-lec02": ChemCh3Lecture02,
  "chem-2-ch01-env-lec01": Chem2Ch1Lecture01,
  "phy-2-ch01-thermo-lec01": Phy2Ch1Lecture01,
  "phy-2-ch01-thermo-lec02": Phy2Ch1Lecture02,
  "phy-1-ch02-vector-lab": VectorAdditionLecture,
  "chem-1-ch02-bohr-atom": BohrAtomLecture,
  "math-1-ch09-derivative-lab": DerivativeLabLecture,
  "bio-1-ch02-mitosis-lab": MitosisLabLecture,
};

/**
 * Full course lectures using CourseLectureLayout render their own clean
 * mobile-first header & TOC, so DynamicLectureShell omits duplicate title cards.
 */
export const SELF_HEADED_LECTURE_KEYS = new Set<string>([
  "chem-1-ch03-periodic-part1",
  "chem-1-ch03-sblock-lec02",
  "chem-2-ch01-env-lec01",
  "phy-2-ch01-thermo-lec01",
  "phy-2-ch01-thermo-lec02",
]);

export function getLectureComponent(
  key: string
): React.ComponentType<BuiltinLectureComponentProps> | null {
  return LECTURE_COMPONENT_REGISTRY[key] || null;
}
