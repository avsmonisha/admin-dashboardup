import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="relative flex h-[50px] w-[50px] items-center justify-center rounded-full bg-white"
    >
      {/* 🌙 Light mode → Moon */}
      {theme === "light" && (
        <div className="flex h-[45px] w-[45px] items-center justify-center rounded-full bg-[#EEF2FF] border-2 border-black">
  <Moon
    className="h-6 w-6 text-[#4F46E5]"
    strokeWidth={1.5}
  />
</div>

      )}

      {/* ☀️ Dark mode → Sun */}
      {theme === "dark" && (
        <div className="flex h-[45px] w-[45px] items-center justify-center rounded-full bg-[#334155] border border-black">
          <Sun
            className="h-6 w-6  text-yellow-400"
            strokeWidth={1.5}
          />
        </div>
      )}
    </button>
  );
}
