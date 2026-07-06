import Link from "next/link";
import { Code2 } from "lucide-react";

interface AppLogoProps {
  showText?: boolean;
}

export default function AppLogo({
  showText = true,
}: AppLogoProps) {
  return (
    <Link
      href="/dashboard"
      className="flex items-center gap-2 transition-opacity hover:opacity-90"
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary text-primary-foreground shadow-md">
        <Code2 className="h-5 w-5" />
      </div>

      {showText && (
        <div className="flex flex-col leading-none">
         <span className="text-[18px] font-semibold tracking-tight">
    DeveloperOS
</span>

        </div>
      )}
    </Link>
  );
}