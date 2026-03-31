import { useState } from "react";
import Theme from "./components/Theme";
import AdminNav from "./components/nav/AdminNav";
import DashNav from "./components/nav/DashNav";
import PubNav from "./components/nav/PubNav";
import { NOTIFS } from "./data/mockData";
import AdminHome from "./pages/admin/AdminHome";
import AdminMessages from "./pages/admin/AdminMessages";
import AdminProfile from "./pages/admin/AdminProfile";
import Analytics from "./pages/admin/Analytics";
import CertGen from "./pages/admin/CertGen";
import Complaints from "./pages/admin/Complaints";
import ManagePosts from "./pages/admin/ManagePosts";
import ManageUsers from "./pages/admin/ManageUsers";
import ForgotPage from "./pages/ForgotPage";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import DashHome from "./pages/dashboard/DashHome";
import FollowersPage from "./pages/dashboard/FollowersPage";
import MessagingPage from "./pages/dashboard/MessagingPage";
import MyPostsPage from "./pages/dashboard/MyPostsPage";
import NotificationsPage from "./pages/dashboard/NotificationsPage";
import ProfilePage from "./pages/dashboard/ProfilePage";
import { setAuth } from "./lib/api";

export default function App() {
  const [dark, setDark] = useState(false);
  const [page, setPage] = useState("home");
  const [user, setUser] = useState(null);
  const [notifs, setNotifs] = useState(NOTIFS.map((n) => ({ ...n })));
  const [chatInitUser, setChatInitUser] = useState(null);
  const [homeScrollTo, setHomeScrollTo] = useState(null);

  const go = (p, extra) => {
    if (p === "about") {
      setHomeScrollTo("about");
      setPage("home");
      return;
    }
    setPage(p);
    if (p === "messaging") setChatInitUser(extra || null);
  };
  const logout = () => {
    setAuth("");
    setUser(null);
    go("home");
  };

  const unread = notifs.filter((n) => !n.read).length;
  const isAdmin = user?.role === "admin";

  const dashPages = new Set(["dash-home", "messaging", "my-posts", "followers", "notifications", "profile"]);
  const adminPages = new Set(["admin-home", "manage-users", "manage-posts", "complaints", "cert-gen", "analytics", "admin-messages", "admin-profile"]);
  const pubPages = new Set(["home"]);

  function renderPage() {
    switch (page) {
      case "home":
        return <HomePage go={go} scrollTo={homeScrollTo} onScrollDone={() => setHomeScrollTo(null)} />;
      case "login":
        return <LoginPage go={go} setUser={setUser} />;
      case "register":
        return <RegisterPage go={go} />;
      case "forgot":
        return <ForgotPage go={go} />;

      case "dash-home":
        return <DashHome user={user} go={go} />;
      case "messaging":
        return <MessagingPage user={user} initUser={chatInitUser} />;
      case "my-posts":
        return <MyPostsPage user={user} />;
      case "followers":
        return <FollowersPage go={go} />;
      case "notifications":
        return <NotificationsPage notifs={notifs} setNotifs={setNotifs} />;
      case "profile":
        return <ProfilePage user={user} setUser={setUser} />;

      case "admin-home":
        return <AdminHome go={go} />;
      case "manage-users":
        return <ManageUsers />;
      case "manage-posts":
        return <ManagePosts />;
      case "complaints":
        return <Complaints />;
      case "cert-gen":
        return <CertGen />;
      case "analytics":
        return <Analytics />;
      case "admin-messages":
        return <AdminMessages setNotifs={setNotifs} />;
      case "admin-profile":
        return <AdminProfile />;

      default:
        return <HomePage go={go} />;
    }
  }

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", color: "var(--text)" }}>
      <Theme dark={dark} />
      {pubPages.has(page) && <PubNav dark={dark} setDark={setDark} go={go} />}
      {dashPages.has(page) && !isAdmin && <DashNav dark={dark} setDark={setDark} go={go} page={page} unread={unread} onLogout={logout} />}
      {adminPages.has(page) && isAdmin && <AdminNav dark={dark} setDark={setDark} go={go} page={page} onLogout={logout} />}
      {renderPage()}
    </div>
  );
}
