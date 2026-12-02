import { EXPERIENCE_DATA } from "@/data/experience";
import { projects as LOCAL_PROJECTS } from "@/data/projects";
import { getAwards, getExperiences, getProjects } from "@/lib/integrations/notion";
import { NextResponse } from "next/server";

export const revalidate = 3600;

const SKILLS_DATA = {
  frontend: "React, Next.js, TypeScript, JavaScript, Tailwind CSS, Three.js, Framer Motion, HTML5/CSS3",
  backend: "Java Spring Boot, Python, Node.js, .NET, PostgreSQL, MongoDB, Redis, REST APIs, Microservices",
  mobileAndCloud: "Flutter, Kotlin, Firebase, Docker, Git, Google Cloud Platform, Linux, CI/CD",
};

export async function GET() {
  let experiences = await getExperiences().catch(() => []);
  if (!experiences || experiences.length === 0) {
    experiences = EXPERIENCE_DATA;
  }

  let projectsList = await getProjects().catch(() => []);
  if (!projectsList || projectsList.length === 0) {
    projectsList = LOCAL_PROJECTS;
  }

  const awardsList = await getAwards().catch(() => []);

  const markdown = `# Adithya Krishnan

> Software Engineer specializing in full-stack web development, cloud architecture, and modern scalable web technologies. Currently Software Engineer at Equifax.

## Work Experience
${experiences
  .map(
    (exp) =>
      `- **${exp.title}** at [${exp.company}](${exp.companyUrl || "#"}) (${exp.period})`
  )
  .join("\n")}

## Technical Skills
- **Frontend:** ${SKILLS_DATA.frontend}
- **Backend:** ${SKILLS_DATA.backend}
- **Mobile & Cloud:** ${SKILLS_DATA.mobileAndCloud}

## Key Projects
${projectsList
  .map(
    (p) =>
      `- **[${p.name}](${p.view})** (${p.type || "Project"}${p.date ? ` - ${p.date}` : ""}): ${p.description}`
  )
  .join("\n")}
${
  awardsList && awardsList.length > 0
    ? `\n## Awards & Recognition\n` +
      awardsList
        .map(
          (a) => `- **${a.title}** - ${a.org} (${a.team ? `${a.team}, ` : ""}${a.date})`
        )
        .join("\n")
    : ""
}
## Links & Contact
- **Website:** https://www.adithyakrishnan.com
- **Book a Meeting:** https://www.adithyakrishnan.com/book
- **GitHub:** https://github.com/fal3n-4ngel
- **LinkedIn:** https://www.linkedin.com/in/fal3n-4ngel/
- **Email:** mailto:hello@adithyakrishnan.com
- **Resume:** https://www.adithyakrishnan.com/Resume_Adithya_Krishnan.pdf
`;

  return new NextResponse(markdown, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
