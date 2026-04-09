import TaskItem from "./TaskItem.tsx";
import type { Task } from "../App.tsx";

interface Props {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
  onError?: (error: string) => void;
}

function TaskList({ tasks, setTasks, onError }: Props) {
  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          tasks={tasks}
          setTasks={setTasks}
          onError={onError}
        />
      ))}
    </ul>
  );
}

export default TaskList;