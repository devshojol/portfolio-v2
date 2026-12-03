import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
// Kept ahead of the components, as on the homepage: v2.css must come first in the cascade.
import "../../v2.css";
import ProjectDetail from "@/components/Projects/ProjectDetail";
import ProjectPageChrome from "@/components/Projects/ProjectPageChrome";
import { profile } from "@/data/portfolio";
import { findProjectDetail, projectDetails } from "@/data/projectDetails";

type Props = { params: Promise<{ slug: string }> };

/** Only the projects with a case study get a page; anything else is a 404. */
export const dynamicParams = false;

/** One static page per case study. */
export const generateStaticParams = () => projectDetails.map((project) => ({ slug: project.slug }));

/** Per-project title, description and canonical, so each case study is its own search result. */
export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
  const project = findProjectDetail((await params).slug);
  if (!project) return {};
  const url = `/projects/${project.slug}`;
  return {
    title: `${project.name} — Case study`,
    description: project.summary,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: `${project.name} · ${profile.name}`,
      description: project.summary,
      images: [{ url: project.cover.src, width: project.cover.width, height: project.cover.height }],
    },
  };
};

/** Route for `/projects/[slug]`: the case study as a full page, which is how phones and tablets open it. */
const ProjectPage = async ({ params }: Props) => {
  const project = findProjectDetail((await params).slug);
  if (!project) notFound();

  return (
    <main className="v2 v2-detail-page min-h-screen pb-16">
      <ProjectPageChrome />
      <div className="v2-container mt-12 md:mt-20">
        <div className="mx-auto max-w-[78rem]">
          <Link
            href="/#v2-works"
            className="v2-label v2-underline mb-8 inline-flex items-center gap-2 pb-1 text-white/55">
            <span aria-hidden="true">&larr;</span> All works
          </Link>
          <ProjectDetail project={project} />
          <p className="v2-label mt-16 text-white/30">
            &copy; {new Date().getFullYear()} {profile.name}
          </p>
        </div>
      </div>
    </main>
  );
};

export default ProjectPage;
