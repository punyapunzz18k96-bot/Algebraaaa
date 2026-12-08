import { FolderKanban } from 'lucide-react';
import ProgressBar from './ProgressBar';
import type { ProjectProgressItem } from '../types';

export default function ProjectProgress({ items }: { items: ProjectProgressItem[] }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-sm font-semibold text-slate-800">Project progress</h3>
        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
          {items.length} {items.length === 1 ? 'project' : 'projects'}
        </span>
      </div>

      {items.length === 0 ? (
        <p className="mt-4 text-sm text-slate-500">No project data available yet.</p>
      ) : (
        <div className="mt-4 space-y-4">
          {items.map((project) => (
            <div key={project.project_id}>
              <div className="mb-2 flex items-center justify-between gap-3">
                <span className="inline-flex min-w-0 items-center gap-2 text-sm text-slate-700">
                  <FolderKanban className="h-4 w-4 shrink-0 text-indigo-500" />
                  <span className="truncate">{project.title}</span>
                </span>
                <span className="shrink-0 text-xs text-slate-500">
                  {project.completed}/{project.total} done
                </span>
              </div>
              <ProgressBar value={project.percent} showLabel />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
