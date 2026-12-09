import Image from "next/image";
import { cn } from "@/lib/utils";

type LogoProps = {
  on: "light" | "navy";
  className?: string;
};

export function Logo({ on, className }: LogoProps) {
  const src =
    on === "light" ? "/brand/shirma-light.svg" : "/brand/shirma-dark.svg";
  return (
    <Image
      className={cn("h-auto w-[132px] sm:w-[152px]", className)}
      src={src}
      alt="Ширма"
      width={180}
      height={39}
      unoptimized
      priority={on === "light"}
    />
  );
}
