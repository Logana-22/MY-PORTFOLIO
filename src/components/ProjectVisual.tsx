import type { ProjectEntry } from '../data/portfolioData';

interface ProjectVisualProps {
  project: ProjectEntry;
  expanded?: boolean;
}

export function ProjectVisual({ project, expanded = false }: ProjectVisualProps) {
  if (project.visualType === 'image' && project.image) {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#161820]">
        <img
          src={project.image}
          alt={`${project.title} — ${project.environmentTag}`}
          loading="eager"
          className={`h-full w-full object-cover transition-transform duration-700 ${
            expanded ? '' : 'group-hover:scale-[1.03]'
          }`}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121318]/80 via-transparent to-[#121318]/15"
        />
      </div>
    );
  }

  // Bespoke restrained architectural UI schematic for Research Paper QA System (RAG)
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#191B23] p-6">
      <div className="flex items-center justify-between border-b border-[#F2EDE4]/10 pb-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#B57F6E]">
          FAISS • Similarity &amp; MMR Retrieval
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#B7B0A4]">
          Page-Level Citations
        </span>
      </div>

      <div className="my-auto grid grid-cols-12 items-center gap-4 py-4">
        <div className="col-span-5 space-y-2">
          {['Paper_01.pdf (PyMuPDF)', 'Paper_02.pdf (Chunks)', 'FAISS Vector Store'].map((label) => (
            <div
              key={label}
              className="rounded-lg border border-[#F2EDE4]/12 bg-[#121318] px-3 py-2 font-mono text-[10px] text-[#D7D0C4]"
            >
              {label}
            </div>
          ))}
        </div>
        <div className="col-span-2 flex items-center justify-center">
          <div className="h-[1px] w-full bg-[#C2A675]/45" />
        </div>
        <div className="col-span-5 rounded-xl border border-[#B57F6E]/40 bg-[#121318] p-3.5">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#C2A675]">
            Grounded Answer
          </p>
          <div className="mt-2 space-y-1.5">
            <div className="h-1.5 w-full rounded bg-[#F2EDE4]/20" />
            <div className="h-1.5 w-4/5 rounded bg-[#F2EDE4]/15" />
            <div className="h-1.5 w-3/5 rounded bg-[#F2EDE4]/10" />
          </div>
          <span className="mt-3 inline-block rounded border border-[#B57F6E]/40 bg-[#B57F6E]/15 px-2 py-0.5 font-mono text-[9px] text-[#F2EDE4]">
            Source + Page Citation
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#F2EDE4]/10 pt-3 font-mono text-[10px] text-[#9B958A]">
        <span>Sentence-Transformers + BGE</span>
        <span className="text-[#F2EDE4]">Streamlit Dashboard</span>
      </div>
    </div>
  );
}
