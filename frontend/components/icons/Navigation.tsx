import React from "react";

import { COLORS, Colors } from "styles/var/colors";
import { ICON_SIZES, IconSizes } from "styles/var/icon_sizes";

interface INavigationIconProps {
  color?: Colors;
  size?: IconSizes;
}

type NavigationIconName =
  | "monitor"
  | "sliders-horizontal"
  | "package"
  | "chart-no-axes-column-increasing"
  | "shield-check";

const createNavigationIcon = (name: NavigationIconName) => {
  const NavigationIcon = ({
    color = "ui-fleet-black-75",
    size = "large",
  }: INavigationIconProps) => (
    <svg
      width={ICON_SIZES[size]}
      height={ICON_SIZES[size]}
      viewBox="0 0 24 24"
      fill="none"
      stroke={COLORS[color]}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {name === "monitor" && (
        <>
          <rect x="3" y="4" width="18" height="13" rx="1.8" />
          <path d="M8 21h8M12 17v4" />
        </>
      )}
      {name === "sliders-horizontal" && (
        <>
          <path d="M4 6h5m4 0h7M4 12h9m4 0h3M4 18h2m4 0h10" />
          <circle cx="11" cy="6" r="2" />
          <circle cx="15" cy="12" r="2" />
          <circle cx="8" cy="18" r="2" />
        </>
      )}
      {name === "package" && (
        <>
          <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
          <path d="m4.3 7.7 7.7 4.4 7.7-4.4M12 12.1V21M8 5.3l8 4.5" />
        </>
      )}
      {name === "chart-no-axes-column-increasing" && (
        <>
          <path d="M4 20V4M4 20h17" />
          <rect x="7" y="12" width="3" height="4" rx="0.5" />
          <rect x="13" y="8" width="3" height="8" rx="0.5" />
          <rect x="19" y="4" width="3" height="12" rx="0.5" />
        </>
      )}
      {name === "shield-check" && (
        <>
          <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
          <path d="m9 12 2 2 4-4" />
        </>
      )}
    </svg>
  );

  NavigationIcon.displayName = "NavigationIcon";
  return NavigationIcon;
};

export const Monitor = createNavigationIcon("monitor");
export const SlidersHorizontal = createNavigationIcon("sliders-horizontal");
export const Package = createNavigationIcon("package");
export const ChartNoAxesColumnIncreasing = createNavigationIcon(
  "chart-no-axes-column-increasing"
);
export const ShieldCheck = createNavigationIcon("shield-check");
