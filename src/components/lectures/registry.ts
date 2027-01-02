"use client";

import React from "react";
import dynamic from "next/dynamic";

export interface BuiltinLectureComponentProps {
  lang: "bn" | "en";
}

function LectureLoadingFallback() {
  return React.createElement(
    "div",
    {
      className:
        "rounded-2xl border border-neutral-200 bg-white p-10 text-center text-sm text-neutral-500",
    },
    "লেকচার ও অ্যানিমেশন লোড হচ্ছে..."
  );
}

const VectorAdditionLecture = dynamic(() => import("./VectorAdditionLecture"), {
  loading: LectureLoadingFallback,
});
const BohrAtomLecture = dynamic(() => import("./BohrAtomLecture"), {
  loading: LectureLoadingFallback,
});
const DerivativeLabLecture = dynamic(() => import("./DerivativeLabLecture"), {
  loading: LectureLoadingFallback,
});
const MitosisLabLecture = dynamic(() => import("./MitosisLabLecture"), {
  loading: LectureLoadingFallback,
});
const Chem1Ch2Lecture01 = dynamic<BuiltinLectureComponentProps>(
  () => import("./courses/chemistry-1st/chapter-02/lecture-01/Chem1Ch2Lecture01"),
  { loading: LectureLoadingFallback }
);
const Chem1Ch2Lecture02 = dynamic<BuiltinLectureComponentProps>(
  () => import("./courses/chemistry-1st/chapter-02/lecture-02/Chem1Ch2Lecture02"),
  { loading: LectureLoadingFallback }
);
const ChemCh3Lecture01 = dynamic<BuiltinLectureComponentProps>(
  () => import("./courses/chemistry-1st/chapter-03/lecture-01/ChemCh3Lecture01"),
  { loading: LectureLoadingFallback }
);
const ChemCh3Lecture02 = dynamic<BuiltinLectureComponentProps>(
  () => import("./courses/chemistry-1st/chapter-03/lecture-02/ChemCh3Lecture02"),
  { loading: LectureLoadingFallback }
);
const Chem2Ch1Lecture01 = dynamic<BuiltinLectureComponentProps>(
  () => import("./courses/chemistry-2nd/chapter-01/lecture-01/Chem2Ch1Lecture01"),
  { loading: LectureLoadingFallback }
);
const Chem2Ch1Lecture02 = dynamic<BuiltinLectureComponentProps>(
  () => import("./courses/chemistry-2nd/chapter-01/lecture-02/Chem2Ch1Lecture02"),
  { loading: LectureLoadingFallback }
);
const Chem2Ch1Lecture03 = dynamic<BuiltinLectureComponentProps>(
  () => import("./courses/chemistry-2nd/chapter-01/lecture-03/Chem2Ch1Lecture03"),
  { loading: LectureLoadingFallback }
);
const Chem2Ch1Lecture04 = dynamic<BuiltinLectureComponentProps>(
  () => import("./courses/chemistry-2nd/chapter-01/lecture-04/Chem2Ch1Lecture04"),
  { loading: LectureLoadingFallback }
);
const Phy1Ch2Lecture01 = dynamic<BuiltinLectureComponentProps>(
  () => import("./courses/physics-1st/chapter-02/lecture-01/Phy1Ch2Lecture01"),
  { loading: LectureLoadingFallback }
);
const Phy1Ch2Lecture02 = dynamic<BuiltinLectureComponentProps>(
  () => import("./courses/physics-1st/chapter-02/lecture-02/Phy1Ch2Lecture02"),
  { loading: LectureLoadingFallback }
);
const Phy1Ch2Lecture03 = dynamic<BuiltinLectureComponentProps>(
  () => import("./courses/physics-1st/chapter-02/lecture-03/Phy1Ch2Lecture03"),
  { loading: LectureLoadingFallback }
);
const Phy2Ch1Lecture01 = dynamic<BuiltinLectureComponentProps>(
  () => import("./courses/physics-2nd/chapter-01/lecture-01/Phy2Ch1Lecture01"),
  { loading: LectureLoadingFallback }
);
const Phy2Ch1Lecture02 = dynamic<BuiltinLectureComponentProps>(
  () => import("./courses/physics-2nd/chapter-01/lecture-02/Phy2Ch1Lecture02"),
  { loading: LectureLoadingFallback }
);
const Phy2Ch1Lecture03 = dynamic<BuiltinLectureComponentProps>(
  () => import("./courses/physics-2nd/chapter-01/lecture-03/Phy2Ch1Lecture03"),
  { loading: LectureLoadingFallback }
);
const Phy2Ch1Lecture04 = dynamic<BuiltinLectureComponentProps>(
  () => import("./courses/physics-2nd/chapter-01/lecture-04/Phy2Ch1Lecture04"),
  { loading: LectureLoadingFallback }
);
const Phy2Ch1NumericalSheet01 = dynamic<BuiltinLectureComponentProps>(
  () => import("./courses/physics-2nd/chapter-01/numericals/Phy2Ch1NumericalSheet01"),
  { loading: LectureLoadingFallback }
);
const Math1Ch3Lecture01 = dynamic<BuiltinLectureComponentProps>(
  () => import("./courses/math-1st/chapter-03/lecture-01/Math1Ch3Lecture01"),
  { loading: LectureLoadingFallback }
);
const Math1Ch3Lecture02 = dynamic<BuiltinLectureComponentProps>(
  () => import("./courses/math-1st/chapter-03/lecture-02/Math1Ch3Lecture02"),
  { loading: LectureLoadingFallback }
);
const Math1Ch3Lecture03 = dynamic<BuiltinLectureComponentProps>(
  () => import("./courses/math-1st/chapter-03/lecture-03/Math1Ch3Lecture03"),
  { loading: LectureLoadingFallback }
);
const Math1Ch3Lecture04 = dynamic<BuiltinLectureComponentProps>(
  () => import("./courses/math-1st/chapter-03/lecture-04/Math1Ch3Lecture04"),
  { loading: LectureLoadingFallback }
);
const Math1Ch3Lecture05 = dynamic<BuiltinLectureComponentProps>(
  () => import("./courses/math-1st/chapter-03/lecture-05/Math1Ch3Lecture05"),
  { loading: LectureLoadingFallback }
);
const Math1Ch3Lecture06 = dynamic<BuiltinLectureComponentProps>(
  () => import("./courses/math-1st/chapter-03/lecture-06/Math1Ch3Lecture06"),
  { loading: LectureLoadingFallback }
);
const Math1Ch3Lecture07 = dynamic<BuiltinLectureComponentProps>(
  () => import("./courses/math-1st/chapter-03/lecture-07/Math1Ch3Lecture07"),
  { loading: LectureLoadingFallback }
);
const Math1Ch3Lecture08 = dynamic<BuiltinLectureComponentProps>(
  () => import("./courses/math-1st/chapter-03/lecture-08/Math1Ch3Lecture08"),
  { loading: LectureLoadingFallback }
);
const Math1Ch3Lecture09 = dynamic<BuiltinLectureComponentProps>(
  () => import("./courses/math-1st/chapter-03/lecture-09/Math1Ch3Lecture09"),
  { loading: LectureLoadingFallback }
);
const Math1Ch3SolutionSheet3A = dynamic<BuiltinLectureComponentProps>(
  () => import("./courses/math-1st/chapter-03/solutions-3a/Math1Ch3SolutionSheet3A"),
  { loading: LectureLoadingFallback }
);
const Math1Ch3SolutionSheet3B = dynamic<BuiltinLectureComponentProps>(
  () => import("./courses/math-1st/chapter-03/solutions-3b/Math1Ch3SolutionSheet3B"),
  { loading: LectureLoadingFallback }
);
const Math1Ch3SolutionSheet3C = dynamic<BuiltinLectureComponentProps>(
  () => import("./courses/math-1st/chapter-03/solutions-3c/Math1Ch3SolutionSheet3C"),
  { loading: LectureLoadingFallback }
);
const Math1Ch3SolutionSheet3D = dynamic<BuiltinLectureComponentProps>(
  () => import("./courses/math-1st/chapter-03/solutions-3d/Math1Ch3SolutionSheet3D"),
  { loading: LectureLoadingFallback }
);
const Math1Ch3SolutionSheet3E = dynamic<BuiltinLectureComponentProps>(
  () => import("./courses/math-1st/chapter-03/solutions-3e/Math1Ch3SolutionSheet3E"),
  { loading: LectureLoadingFallback }
);
const Math1Ch3SolutionSheet3F = dynamic<BuiltinLectureComponentProps>(
  () => import("./courses/math-1st/chapter-03/solutions-3f/Math1Ch3SolutionSheet3F"),
  { loading: LectureLoadingFallback }
);
const Math1Ch3SolutionSheet3G = dynamic<BuiltinLectureComponentProps>(
  () => import("./courses/math-1st/chapter-03/solutions-3g/Math1Ch3SolutionSheet3G"),
  { loading: LectureLoadingFallback }
);
const Math1Ch7Lecture01 = dynamic<BuiltinLectureComponentProps>(
  () => import("./courses/math-1st/chapter-07/lecture-01/Math1Ch7Lecture01"),
  { loading: LectureLoadingFallback }
);
const Math1Ch7Lecture02 = dynamic<BuiltinLectureComponentProps>(
  () => import("./courses/math-1st/chapter-07/lecture-02/Math1Ch7Lecture02"),
  { loading: LectureLoadingFallback }
);
const Math1Ch7SolutionSheet01 = dynamic<BuiltinLectureComponentProps>(
  () => import("./courses/math-1st/chapter-07/solutions-01/Math1Ch7SolutionSheet01"),
  { loading: LectureLoadingFallback }
);
const Math1Ch7SolutionSheet02 = dynamic<BuiltinLectureComponentProps>(
  () => import("./courses/math-1st/chapter-07/solutions-02/Math1Ch7SolutionSheet02"),
  { loading: LectureLoadingFallback }
);

export const LECTURE_COMPONENT_REGISTRY: Record<
  string,
  React.ComponentType<BuiltinLectureComponentProps>
> = {
  "chem-1-ch02-qual-lec01": Chem1Ch2Lecture01,
  "chem-1-ch02-qual-lec02": Chem1Ch2Lecture02,
  "chem-1-ch03-periodic-part1": ChemCh3Lecture01,
  "chem-1-ch03-sblock-lec02": ChemCh3Lecture02,
  "chem-2-ch01-env-lec01": Chem2Ch1Lecture01,
  "chem-2-ch01-env-lec02": Chem2Ch1Lecture02,
  "chem-2-ch01-env-lec03": Chem2Ch1Lecture03,
  "chem-2-ch01-env-lec04": Chem2Ch1Lecture04,
  "phy-1-ch02-vec-lec01": Phy1Ch2Lecture01,
  "phy-1-ch02-vec-lec02": Phy1Ch2Lecture02,
  "phy-1-ch02-vec-lec03": Phy1Ch2Lecture03,
  "phy-2-ch01-thermo-lec01": Phy2Ch1Lecture01,
  "phy-2-ch01-thermo-lec02": Phy2Ch1Lecture02,
  "phy-2-ch01-thermo-lec03": Phy2Ch1Lecture03,
  "phy-2-ch01-thermo-lec04": Phy2Ch1Lecture04,
  "phy-2-ch01-thermo-num01": Phy2Ch1NumericalSheet01,
  "math-1-ch03-straight-lec01": Math1Ch3Lecture01,
  "math-1-ch03-straight-lec02": Math1Ch3Lecture02,
  "math-1-ch03-straight-lec03": Math1Ch3Lecture03,
  "math-1-ch03-straight-lec04": Math1Ch3Lecture04,
  "math-1-ch03-straight-lec05": Math1Ch3Lecture05,
  "math-1-ch03-straight-lec06": Math1Ch3Lecture06,
  "math-1-ch03-straight-lec07": Math1Ch3Lecture07,
  "math-1-ch03-straight-lec08": Math1Ch3Lecture08,
  "math-1-ch03-straight-lec09": Math1Ch3Lecture09,
  "math-1-ch03-straight-sol3a": Math1Ch3SolutionSheet3A,
  "math-1-ch03-straight-sol3b": Math1Ch3SolutionSheet3B,
  "math-1-ch03-straight-sol3c": Math1Ch3SolutionSheet3C,
  "math-1-ch03-straight-sol3d": Math1Ch3SolutionSheet3D,
  "math-1-ch03-straight-sol3e": Math1Ch3SolutionSheet3E,
  "math-1-ch03-straight-sol3f": Math1Ch3SolutionSheet3F,
  "math-1-ch03-straight-sol3g": Math1Ch3SolutionSheet3G,
  "math-1-ch07-trig-lec01": Math1Ch7Lecture01,
  "math-1-ch07-trig-lec02": Math1Ch7Lecture02,
  "math-1-ch07-trig-sol01": Math1Ch7SolutionSheet01,
  "math-1-ch07-trig-sol02": Math1Ch7SolutionSheet02,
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
  "chem-1-ch02-qual-lec01",
  "chem-1-ch02-qual-lec02",
  "chem-1-ch03-periodic-part1",
  "chem-1-ch03-sblock-lec02",
  "chem-2-ch01-env-lec01",
  "chem-2-ch01-env-lec02",
  "chem-2-ch01-env-lec03",
  "chem-2-ch01-env-lec04",
  "phy-1-ch02-vec-lec01",
  "phy-1-ch02-vec-lec02",
  "phy-1-ch02-vec-lec03",
  "phy-2-ch01-thermo-lec01",
  "phy-2-ch01-thermo-lec02",
  "phy-2-ch01-thermo-lec03",
  "phy-2-ch01-thermo-lec04",
  "phy-2-ch01-thermo-num01",
  "math-1-ch03-straight-lec01",
  "math-1-ch03-straight-lec02",
  "math-1-ch03-straight-lec03",
  "math-1-ch03-straight-lec04",
  "math-1-ch03-straight-lec05",
  "math-1-ch03-straight-lec06",
  "math-1-ch03-straight-lec07",
  "math-1-ch03-straight-lec08",
  "math-1-ch03-straight-lec09",
  "math-1-ch03-straight-sol3a",
  "math-1-ch03-straight-sol3b",
  "math-1-ch03-straight-sol3c",
  "math-1-ch03-straight-sol3d",
  "math-1-ch03-straight-sol3e",
  "math-1-ch03-straight-sol3f",
  "math-1-ch03-straight-sol3g",
  "math-1-ch07-trig-lec01",
  "math-1-ch07-trig-lec02",
  "math-1-ch07-trig-sol01",
  "math-1-ch07-trig-sol02",
]);

export function getLectureComponent(
  key: string
): React.ComponentType<BuiltinLectureComponentProps> | null {
  return LECTURE_COMPONENT_REGISTRY[key] || null;
}
