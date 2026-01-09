import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  iconBgColor,
  iconColor,
  subtitleColor,
}) {
  return (
    <Card
      className={cn(
        "group", // still needed for group-hover
        "w-[250px] h-[187px] rounded-[9px] border",
        "bg-white dark:bg-[#0F172A]",
        "border-slate-200/60 dark:border-white/10",
        "shadow-[0px_4px_12px_rgba(0,0,0,0.08)]",
        // ❌ REMOVED transition-all duration-300 ease-out
        "hover:-translate-y-1",
        "hover:shadow-[0px_12px_24px_rgba(0,0,0,0.18)]",
        "dark:hover:shadow-[0px_12px_30px_rgba(56,189,248,0.15)]"
      )}
    >
      <CardContent className="relative h-full p-[18px] flex justify-between">
        {/* LEFT BLOCK */}
        <div className="flex flex-col">
          {/* TITLE */}
          <p className="mt-4 font-poppins text-[12px] font-medium text-[#94A3B8]">
            {title}
          </p>

          {/* VALUE */}
          <p className="mt-[37px] font-poppins font-semibold text-[24px] text-[#020617] dark:text-[#F1F5F9]">
            {value}
          </p>

          {/* SUBTITLE */}
          <p
            className={cn(
              "mt-[27px] font-poppins font-semibold text-[12px]",
              subtitleColor
            )}
          >
            {subtitle}
          </p>
        </div>

        {/* ICON */}
        <div
          className={cn(
            "h-[48px] w-[48px] rounded-[12px] flex items-center justify-center",
            "group-hover:scale-110",
            iconBgColor
          )}
        >
          <Icon className={cn("h-[22px] w-[22px]", iconColor)} />
        </div>
      </CardContent>
    </Card>
  );
}
