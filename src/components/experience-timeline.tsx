"use client";
import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, MapPin } from "lucide-react";
import { experience } from "@/data/portfolio";

function ImpactText({ text }: { text: string }) {
  return text
    .split(/(20\+ production agents|15M\+ calculations|\$800K)/g)
    .map((part, index) =>
      /^(20\+|15M\+|\$800K)/.test(part) ? (
        <strong key={index}>{part}</strong>
      ) : (
        part
      ),
    );
}

const journeyFilters = ["All", "Experience", "Education"] as const;

export default function ExperienceTimeline() {
  const [filter, setFilter] = useState<(typeof journeyFilters)[number]>("All");
  const entries = experience.filter(
    (entry) => filter === "All" || (entry.category ?? "Experience") === filter,
  );

  return (
    <>
      <div className="journey-filters" role="group" aria-label="Filter journey">
        {journeyFilters.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={filter === option}
            aria-controls="journey-timeline"
            onClick={() => setFilter(option)}
          >
            {option}
          </button>
        ))}
      </div>
      <div className="experience-timeline" id="journey-timeline">
        {entries.map((entry) => (
          <article
            className={`experience-card panel ${entry.id === "bank-of-america-senior" ? "featured-experience" : ""}`}
            data-relevance={entry.relevance.join(" ")}
            data-category={entry.category ?? "Experience"}
            id={entry.id}
            key={entry.id}
            aria-labelledby={`${entry.id}-title`}
          >
            <div
              className={
                entry.logo
                  ? "timeline-marker"
                  : "timeline-marker timeline-marker-dot"
              }
              aria-hidden="true"
            >
              {entry.logo && (
                <Image
                  src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/logos/${entry.logo}.svg`}
                  alt=""
                  width={64}
                  height={30}
                  unoptimized
                />
              )}
            </div>
            <div className="role-top">
              <span className="experience-company">{entry.company}</span>
              <div className="role-badges">
                <span className="role-category">
                  {entry.category ?? "Experience"}
                </span>
                <span className="role-date">{entry.date}</span>
              </div>
            </div>
            <h3 id={`${entry.id}-title`}>{entry.role}</h3>
            {entry.team && <p className="experience-team">{entry.team}</p>}
            {entry.location && (
              <div className="role-location">
                <MapPin size={12} />
                {entry.location}
              </div>
            )}
            {entry.summary && <p className="role-summary">{entry.summary}</p>}
            {entry.bullets.length > 0 && (
              <ul>
                {entry.bullets.map((bullet) => (
                  <li key={bullet} data-relevance={entry.relevance.join(" ")}>
                    <ArrowUpRight size={12} />
                    <span>
                      <ImpactText text={bullet} />
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>
    </>
  );
}
