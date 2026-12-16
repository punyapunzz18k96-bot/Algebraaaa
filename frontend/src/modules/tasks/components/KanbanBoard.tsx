import type { DragEvent } from 'react';
import { BOARD_COLUMNS, statusDotClass } from '../constants';
import { isOverdue } from '../utils/taskHelpers';
import TaskCard from './TaskCard';
import type { TaskRecord, TaskStatus } from '../types';

interface KanbanBoardProps {
  tasks: TaskRecord[];
  onOpen: (id: string) => void;
  onMove: (id: string, status: TaskStatus) => void;
  canMove: (task: TaskRecord) => boolean;
}

export default function KanbanBoard({ tasks, onOpen, onMove, canMove }: KanbanBoardProps) {
  const handleDrop = (event: DragEvent<HTMLDivElement>, status: TaskStatus) => {
    event.preventDefault();
    const id = event.dataTransfer.getData('text/plain');
    if (id) onMove(id, status);
  };

  return (
    <div className="flex gap-4 overflow-x-auto pb-3">
      {BOARD_COLUMNS.map((column) => {
        const columnTasks = tasks.filter((task) => task.status === column.value);
        return (
          <div
            key={column.value}
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => handleDrop(event, column.value)}
            className="flex min-h-[240px] w-[280px] shrink-0 flex-col rounded-xl border border-neutral-200 bg-neutral-50 p-3 lg:flex-1 lg:min-w-0"
          >
            <div className="mb-3 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className={`h-2.5 w-2.5 rounded-full ${statusDotClass(column.value)}`} />
                <h3 className="text-sm font-semibold text-[#0a0a0a]">{column.label}</h3>
              </div>
              <span className="rounded-full border border-neutral-200 bg-white px-2 py-0.5 text-xs font-medium text-neutral-600">
                {columnTasks.length}
              </span>
            </div>

            <div className="flex-1 space-y-3">
              {columnTasks.length === 0 ? (
                <div className="rounded-lg border border-dashed border-neutral-300 p-4 text-center text-xs text-neutral-400">
                  Drop a task here
                </div>
              ) : (
                columnTasks.map((task) => (
                  <TaskCard
                    key={task.task_id}
                    task={task}
                    onOpen={onOpen}
                    draggable={canMove(task)}
                    onDragStart={
                      canMove(task)
                        ? (event) => {
                            event.dataTransfer.setData('text/plain', task.task_id);
                            event.dataTransfer.effectAllowed = 'move';
                          }
                        : undefined
                    }
                  />
                ))
              )}
            </div>

            {column.value !== 'completed' && column.value !== 'overdue' && (
              <p className="mt-3 text-[11px] text-neutral-400">
                {columnTasks.filter(isOverdue).length} overdue in this column
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
