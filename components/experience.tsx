"use client";

import React, { useRef } from "react";
import SectionHeading from "./section-heading";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";
import { experiencesData } from "@/lib/data";

const iconStyle = {
  background: "var(--surface-2)",
  color: "var(--accent)",
  border: "1px solid var(--line)",
  boxShadow: "none",
  fontSize: "1.5rem",
};

export default function Experience() {
  const ref = useRef<HTMLElement>(null);

  return (
    <section id="experience" ref={ref} className="scroll-mt-28 mb-28 sm:mb-40">
      <SectionHeading>My experience</SectionHeading>
      <VerticalTimeline lineColor="var(--line)">
        {experiencesData.map((item) => (
          <VerticalTimelineElement
            key={item.title}
            contentStyle={{
              background: "var(--surface)",
              boxShadow: "var(--panel-shadow)",
              border: "1px solid var(--line)",
              textAlign: "left",
              padding: "1.3rem 2rem",
              borderRadius: 12,
            }}
            contentArrowStyle={{
              borderRight: "0.4rem solid var(--line)",
            }}
            date={item.date}
            icon={item.icon}
            iconStyle={iconStyle}
          >
            <h3 className="font-semibold capitalize">{item.title}</h3>
            <p className="italic text-sm text-[color:var(--muted)]">{item.company}</p>

            <p className="font-normal !mt-0 text-[color:var(--muted)]">{item.location}</p>
            <p className="!mt-1 !font-normal text-[color:var(--muted)]">{item.description}</p>
          </VerticalTimelineElement>
        ))}
      </VerticalTimeline>
    </section>
  );
}
