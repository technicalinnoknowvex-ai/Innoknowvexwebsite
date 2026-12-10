"use client";

import styles from "./ResumeTemplates.module.css";

function nonEmptyList(items) {
  return Array.isArray(items) ? items.filter((item) => String(item || "").trim()) : [];
}

function formatLinkLabel(url) {
  return String(url || "")
    .replace(/^https?:\/\/(www\.)?/i, "")
    .replace(/\/$/, "");
}

function getContactItems(resume) {
  return [
    resume?.email,
    resume?.phone,
    resume?.location,
    resume?.linkedin ? formatLinkLabel(resume.linkedin) : "",
    resume?.github ? formatLinkLabel(resume.github) : "",
    resume?.portfolio ? formatLinkLabel(resume.portfolio) : "",
  ].filter((value) => String(value || "").trim());
}

function ProjectsSection({ projects }) {
  if (!projects?.length) return null;

  return (
    <section className={styles.sectionBlock}>
      <h2>Projects</h2>
      <div className={styles.entryStack}>
        {projects.map((project, index) => {
          const highlights = nonEmptyList(project.highlights);
          const tech = nonEmptyList(project.technologies);
          if (!project.title && !highlights.length) return null;

          return (
            <article className={styles.entry} key={`${project.title}-${index}`}>
              <div className={styles.entryHeader}>
                <div>
                  <h3>{project.title || "Untitled Project"}</h3>
                  {project.role && <span className={styles.entrySub}>{project.role}</span>}
                </div>
                {(project.duration || project.url) && (
                  <span className={styles.entryMeta}>
                    {[project.duration, project.url ? formatLinkLabel(project.url) : ""]
                      .filter(Boolean)
                      .join(" · ")}
                  </span>
                )}
              </div>
              {tech.length > 0 && (
                <p className={styles.techLine}>
                  <strong>Stack:</strong> {tech.join(", ")}
                </p>
              )}
              {highlights.length > 0 && (
                <ul className={styles.bulletList}>
                  {highlights.map((point, bulletIndex) => (
                    <li key={bulletIndex}>{point}</li>
                  ))}
                </ul>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}

function ExperienceSection({ experience }) {
  if (!experience?.length) return null;

  return (
    <section className={styles.sectionBlock}>
      <h2>Experience</h2>
      <div className={styles.entryStack}>
        {experience.map((item, index) => {
          const highlights = nonEmptyList(item.highlights);
          if (!item.role && !item.organization && !highlights.length) return null;
          const dateSpan = [item.startDate, item.endDate].filter(Boolean).join(" – ");

          return (
            <article className={styles.entry} key={`${item.role}-${item.organization}-${index}`}>
              <div className={styles.entryHeader}>
                <div>
                  <h3>{item.role || "Role"}</h3>
                  {(item.organization || item.location) && (
                    <span className={styles.entrySub}>
                      {[item.organization, item.location].filter(Boolean).join(" · ")}
                    </span>
                  )}
                </div>
                {dateSpan && <span className={styles.entryMeta}>{dateSpan}</span>}
              </div>
              {highlights.length > 0 && (
                <ul className={styles.bulletList}>
                  {highlights.map((point, bulletIndex) => (
                    <li key={bulletIndex}>{point}</li>
                  ))}
                </ul>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}

function EducationSection({ education }) {
  if (!education?.length) return null;

  return (
    <section className={styles.sectionBlock}>
      <h2>Education</h2>
      <div className={styles.entryStack}>
        {education.map((item, index) => (
          <div className={styles.entryHeader} key={`${item.degree}-${index}`}>
            <div>
              <h3>{item.degree || "Degree"}</h3>
              {item.institution && (
                <span className={styles.entrySub}>{item.institution}</span>
              )}
            </div>
            {(item.year || item.score) && (
              <span className={styles.entryMeta}>
                {[item.year, item.score].filter(Boolean).join(" · ")}
              </span>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default function ResumeTemplates({
  resume,
  templateId = "modern-azure",
  forPrint = false,
}) {
  const safeResume = resume || {};
  const skills = nonEmptyList(safeResume.skills);
  const certifications = nonEmptyList(safeResume.certifications);
  const education = Array.isArray(safeResume.education)
    ? safeResume.education.filter((item) => item?.degree || item?.institution)
    : [];
  const contactItems = getContactItems(safeResume);

  const isSidebarLayout =
    templateId === "obsidian-sidebar" || templateId === "indigo-split";
  const isFresherFirst =
    templateId === "fresher-spotlight" || templateId === "amber-editorial";
  const usesPillSkills = [
    "modern-azure",
    "fresher-spotlight",
    "cobalt-banner",
    "obsidian-sidebar",
    "indigo-split",
    "midnight-timeline",
  ].includes(templateId);

  if (isSidebarLayout) {
    return (
      <article
        className={`${styles.sheet} ${styles.sidebarSheet} ${forPrint ? styles.printSheet : ""}`}
        data-template={templateId}
      >
        <aside className={styles.sidebarRail}>
          <div className={styles.identityBlock}>
            <h1>{safeResume.fullName || "Your Full Name"}</h1>
            {safeResume.headline && <p className={styles.headline}>{safeResume.headline}</p>}
          </div>

          {contactItems.length > 0 && (
            <section className={styles.sectionBlock}>
              <h2>Contact</h2>
              <ul className={styles.sidebarList}>
                {contactItems.map((item, index) => (
                  <li key={`${item}-${index}`}>{item}</li>
                ))}
              </ul>
            </section>
          )}

          {skills.length > 0 && (
            <section className={styles.sectionBlock}>
              <h2>Skills</h2>
              <div className={styles.skillPillGrid}>
                {skills.map((skill, index) => (
                  <span className={styles.skillPill} key={`${skill}-${index}`}>
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          )}

          <EducationSection education={education} />

          {certifications.length > 0 && (
            <section className={styles.sectionBlock}>
              <h2>Certifications</h2>
              <ul className={styles.sidebarList}>
                {certifications.map((item, index) => (
                  <li key={`${item}-${index}`}>{item}</li>
                ))}
              </ul>
            </section>
          )}
        </aside>

        <div className={styles.sidebarMain}>
          {safeResume.summary && (
            <section className={styles.sectionBlock}>
              <h2>Profile</h2>
              <p className={styles.summaryText}>{safeResume.summary}</p>
            </section>
          )}
          <ExperienceSection experience={safeResume.experience} />
          <ProjectsSection projects={safeResume.projects} />
        </div>
      </article>
    );
  }

  return (
    <article
      className={`${styles.sheet} ${forPrint ? styles.printSheet : ""}`}
      data-template={templateId}
    >
      <header className={styles.resumeHeader}>
        <div className={styles.identityBlock}>
          <h1>{safeResume.fullName || "Your Full Name"}</h1>
          {safeResume.headline && <p className={styles.headline}>{safeResume.headline}</p>}
        </div>
        {contactItems.length > 0 && (
          <ul className={styles.contactRow} aria-label="Contact details">
            {contactItems.map((item, index) => (
              <li key={`${item}-${index}`}>{item}</li>
            ))}
          </ul>
        )}
      </header>

      {safeResume.summary && (
        <section className={styles.sectionBlock}>
          <h2>Professional Summary</h2>
          <p className={styles.summaryText}>{safeResume.summary}</p>
        </section>
      )}

      {skills.length > 0 && (
        <section className={styles.sectionBlock}>
          <h2>Technical &amp; Core Skills</h2>
          {usesPillSkills ? (
            <div className={styles.skillPillGrid}>
              {skills.map((skill, index) => (
                <span className={styles.skillPill} key={`${skill}-${index}`}>
                  {skill}
                </span>
              ))}
            </div>
          ) : (
            <p className={styles.skillsInline}>{skills.join(" · ")}</p>
          )}
        </section>
      )}

      {isFresherFirst ? (
        <>
          <ProjectsSection projects={safeResume.projects} />
          <ExperienceSection experience={safeResume.experience} />
        </>
      ) : (
        <>
          <ExperienceSection experience={safeResume.experience} />
          <ProjectsSection projects={safeResume.projects} />
        </>
      )}

      <EducationSection education={education} />

      {certifications.length > 0 && (
        <section className={styles.sectionBlock}>
          <h2>Certifications</h2>
          <ul className={styles.bulletList}>
            {certifications.map((item, index) => (
              <li key={`${item}-${index}`}>{item}</li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
