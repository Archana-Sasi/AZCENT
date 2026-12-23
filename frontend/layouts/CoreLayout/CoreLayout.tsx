import classNames from "classnames";
import React, { useContext } from "react";
import { InjectedRouter, Link } from "react-router";

import ascentLogo from "assets/images/ascent-logo.png";
import CommandPalette from "components/CommandPalette";
import SiteTopNav from "components/top_nav/SiteTopNav";
import UserMenu from "components/top_nav/UserMenu";
import { AppContext } from "context/app";
import UnsupportedScreenSize from "layouts/UnsupportedScreenSize";
import shouldShowUnsupportedScreen from "layouts/UnsupportedScreenSize/helpers";
import paths from "router/paths";
import { QueryParams } from "utilities/url";

interface ICoreLayoutProps {
  children: React.ReactNode;
  router: InjectedRouter; // v3
  // TODO: standardize typing and usage of location across app components
  location: {
    pathname: string;
    search: string;
    hash?: string;
    query: QueryParams;
  };
}

const CoreLayout = ({ children, router, location }: ICoreLayoutProps) => {
  const {
    config,
    currentUser,
    currentTeam,
    isAnyTeamAdmin,
    isGlobalAdmin,
  } = useContext(AppContext);

  const onLogoutUser = async () => {
    const { LOGOUT } = paths;
    router.push(LOGOUT);
  };

  const onUserMenuItemClick = (path: string) => {
    router.push(path);
  };

  if (!currentUser || !config) {
    return null;
  }

  const coreWrapperClassnames = classNames("core-wrapper", {
    "low-width-supported": !shouldShowUnsupportedScreen(location.pathname),
  });

  return (
    <div className="app-wrap">
      <CommandPalette />
      {shouldShowUnsupportedScreen(location.pathname) && (
        <UnsupportedScreenSize />
      )}
      <div className="core-header">
        <Link className="core-header__brand" to={paths.DASHBOARD}>
          <img
            className="core-header__brand-logo"
            src={ascentLogo}
            alt="AZCENTRIX"
          />
          <span className="core-header__brand-name">AZCENTRIX</span>
        </Link>
        <UserMenu
          onLogout={onLogoutUser}
          onUserMenuItemClick={onUserMenuItemClick}
          currentUser={currentUser}
          currentTeam={currentTeam}
          isAnyTeamAdmin={isAnyTeamAdmin}
          isGlobalAdmin={isGlobalAdmin}
        />
      </div>
      <div className="core-body">
        <nav className="site-nav-container" aria-label="Primary navigation">
          <SiteTopNav
            config={config}
            currentUser={currentUser}
            location={location}
            onLogoutUser={onLogoutUser}
            onUserMenuItemClick={onUserMenuItemClick}
          />
        </nav>
        <div className={coreWrapperClassnames}>{children}</div>
      </div>
    </div>
  );
};

export default CoreLayout;
