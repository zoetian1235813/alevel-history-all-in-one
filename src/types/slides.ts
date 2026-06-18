import { ReactNode } from "react";

export interface Slide {
  id: number;
  title: string;
  points: ReactNode[];
  teacherNote?: string;
  imagePlaceholder?: string;
  narrationScript?: string;
  visualPrompt?: string;
}

export interface Period {
  id: number;
  title: string;
  duration: string;
  objective: string;
  slides: Slide[];
}

export interface Assignment {
  id: number;
  type: "basic" | "exam";
  title: string;
  description: ReactNode;
  link?: string;
  linkText?: string;
}

export interface WeekLayout {
  weekId: number;
  title: string;
  periods: Period[];
  assignments?: Assignment[];
}

export interface CourseData {
  title: string;
  weeks: WeekLayout[];
}
