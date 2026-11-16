import Link from "next/link";

export default function Footer() {
  return (
    <footer className="font-rubik w-full p-4 border-t border-t-neutral-200 shadow-xs text-center text-xs text-neutral-800">
      Made by{" "}
      <Link className="text-red-700" href="https://www.github.com/rapon1kt">
        rapon1kt
      </Link>
    </footer>
  );
}
