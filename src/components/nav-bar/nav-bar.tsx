import { handleSignOut } from "@/actions/auth/auth";
import { BookCheck, Calendar, LogOut, RotateCcw, Tags } from "lucide-react";
import { Session } from "next-auth";
import Image from "next/image";
import { Dispatch, SetStateAction } from "react";

interface NavBarProps {
  session: Session;
  activeTab: string;
  setActiveTab: Dispatch<SetStateAction<string>>;
}

const navTabs = [
  { id: "tags", label: "Tags", icon: Tags },
  { id: "tasks", label: "Tasks", icon: BookCheck },
  { id: "routines", label: "Routines", icon: RotateCcw },
  { id: "calendar", label: "Calendar", icon: Calendar },
];

export default function NavBar({
  activeTab,
  session,
  setActiveTab,
}: NavBarProps) {
  return (
    <nav className="sm:hidden">
      <div className="p-3 gap-2 flex justify-between items-center w-full">
        {session.user.image && (
          <Image
            width={50}
            height={50}
            className="rounded-full border border-red-500"
            src={session.user.image}
            alt="user_image"
          />
        )}
        <div className="flex-1 flex flex-col">
          <span className="text-sm font-medium">{session.user.name}</span>
          <span className="text-xs">
            {session.user.email!.replace(
              /(\w{3})[\w.-]+@([\w.]+\w)/,
              "$1***@$2",
            )}
          </span>
        </div>
        <form action={handleSignOut}>
          <button
            type="submit"
            className="flex items-center text-xs gap-2 cursor-pointer"
          >
            <LogOut size={18} />
            Log Out
          </button>
        </form>
      </div>
      <div className="flex py-3 flex-1 border-y border-y-neutral-300 justify-around shadow-xs">
        {navTabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`cursor-pointer text-xs flex items-center gap-2 ${
                activeTab === tab.id && "text-red-700"
              }`}
            >
              <Icon size={18} />
              {tab.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
