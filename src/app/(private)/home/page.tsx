import { auth } from "@/lib/auth";
import { homeService } from "@/services";
import { HomeShell } from "@/components";

export default async function Home() {
  const session = await auth();

  const { tasks, tags } = await homeService.getHomeData(session!.user.id);

  return <HomeShell session={session!} tasks={tasks} tags={tags} />;
}
