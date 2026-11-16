import { Tag, Task } from "@/core/domain/models";
import {
  TaskContainer,
  TagContainer,
  CalendarContainer,
  Loading,
  Footer,
} from "@/components";

export default function MainContainer({
  tags,
  tasks,
  activeTab,
}: {
  tags: Tag[];
  tasks: Task[];
  activeTab: string;
}) {
  const renderContainer = () => {
    switch (activeTab) {
      case "tasks":
        return <TaskContainer tasks={tasks} tags={tags} />;
      case "tags":
        return <TagContainer tags={tags} />;
      case "calendar":
        return <CalendarContainer tasks={tasks} tags={tags} />;
      default:
        return <Loading />;
    }
  };

  return (
    <div className="flex-1 justify-between items-center flex flex-col">
      {renderContainer()}
      <Footer />
    </div>
  );
}
