import { DateRange } from "@/components/ui/date-range";
import { Section } from "@/components/ui/section";
import { SECTION_TITLES } from "@/data/resume-data";
import type { EducationEntry } from "@/lib/types";

interface EducationItemProps {
  courses: EducationEntry;
}

function CoursesItem({ courses }: EducationItemProps) {
  const { school, start, end, degree } = courses;

  return (
    <>
      <div className="flex items-baseline justify-between gap-x-2">
        <h3 className="text-sm font-medium leading-snug print:leading-none">
          {school}
        </h3>
        <DateRange start={start} end={end} label="Period" />
      </div>
      <div className="mt-1.5 text-sm text-body print:mt-1 print:text-[12px] print:leading-tight">
        {degree}
      </div>
    </>
  );
}

interface CoursesListProps {
    courses: readonly EducationEntry[];
}

export function Courses({ courses }: CoursesListProps) {
  return (
    <Section title={SECTION_TITLES.courses} titleId="education-section">
      <div className="space-y-4 print:space-y-1">
        {courses.map((item) => (
          <article
            key={`${item.school}-${item.degree}-${item.start}`}
            className="print:break-inside-avoid"
          >
            <CoursesItem courses={item} />
          </article>
        ))}
      </div>
    </Section>
  );
}
