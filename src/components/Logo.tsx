import { useTheme } from "next-themes";
import Image from "next/image";

export function LogoFull({ className }: { className?: string }) {
  const { resolvedTheme } = useTheme();
  return (
    <Image
      src={
        resolvedTheme === "dark"
          ? "/EDDSFullLogo-DarkMode.svg"
          : "/EDDSFullLogo.svg"
      }
      alt="Edds Logo"
      height={40}
      width={160}
      className={className}
    />
  );
}
