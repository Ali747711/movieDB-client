import { useTheme } from "@/context/theme-provider";
import { Moon, Sun } from "@gravity-ui/icons";
import { Switch } from "@heroui/react";

export function WithIcons() {
  const { theme, toggleTheme } = useTheme();

  const darkMode = {
    off: Moon,
    on: Sun,
  };

  return (
    <div className="flex gap-3">
      <Switch key={""} defaultSelected size="lg">
        <>
          <Switch.Control onClick={toggleTheme}>
            <Switch.Thumb>
              <Switch.Icon color={theme === "light" ? "yellow" : "black"}>
                {theme === "light" ? (
                  <darkMode.on className="size-3 text-inherit opacity-100 " />
                ) : (
                  <darkMode.off className="size-3 text-inherit opacity-70" />
                )}
              </Switch.Icon>
            </Switch.Thumb>
          </Switch.Control>
        </>
      </Switch>
    </div>
  );
}
