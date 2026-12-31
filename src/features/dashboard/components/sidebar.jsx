import { NavLink, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { useTheme } from "../../../app/providers/ThemeContext.jsx";

import { useSelector } from "react-redux";
import { useState, useRef, useEffect } from "react";

import { performLogout } from "@/shared/utils/logoutService.js";
import DeleteAccountModal from "./DeleteAccountModal.jsx";

const navItems = [
  {
    icon: "bi-person-badge",
    label: "Personal Calendar",
    path: "/dashboard/personal",
  },
  {
    icon: "bi-grid-1x2",
    label: "Calendars Gallery",
    path: "/dashboard/gallery",
  },
  {
    icon: "bi-clock-history",
    label: "Daily Calendar",
    path: "/dashboard/daily",
  },
  {
    icon: "bi-calendar-week",
    label: "Weekly Calendar",
    path: "/dashboard/weekly",
  },
];

export default function Sidebar() {

  const { theme, toggleTheme } = useTheme();

  const navigate = useNavigate();
  const userData = useSelector((state) => state.auth.userData);

  const isDark = theme === "dark";

  const [menuOpen, setMenuOpen] = useState(false);
  const [deleteAccountOpen, setDeleteAccountOpen] = useState(false);

  const menuRef = useRef(null);

  // CLOSE MENU ON OUTSIDE CLICK
  useEffect(() => {

    const handler = (e) => {

      if (
          menuRef.current &&
          !menuRef.current.contains(e.target)
      ) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handler);

    return () => {
      document.removeEventListener("mousedown", handler);
    };

  }, []);

  // LOGOUT
  const handleLogout = async () => {
    try {
      await performLogout();
      navigate("/login");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
      <>
      <motion.aside
          initial={{ width: 88 }}
          whileHover={{ width: 280 }}
          transition={{
            type: "spring",
            bounce: 0,
            duration: 0.4,
          }}
          className={`
        group
        z-50
        flex
        flex-col
        m-4
        rounded-2xl
        border
        shadow-2xl
        backdrop-blur-3xl
        overflow-hidden
        border-white/10 bg-field text-white
      `}
      >

        {/* LOGO */}
        <div
            className="px-6 py-8 flex items-center gap-4 cursor-pointer"
            onClick={() => navigate("/")}
        >

          <img
              src="/logo.webp"
              alt="Timeline"
              className="
            w-10
            h-10
            shrink-0
            rounded-2xl
            object-cover
            shadow-lg
            
          "
          />

          <span
              className={`
            text-xl
            font-medium
            tracking-tight
            whitespace-nowrap
            opacity-0
            group-hover:opacity-100
            transition-opacity
            duration-300
            text-white
          `}
          >
          Timeline
        </span>
        </div>

        {/* NAVIGATION */}
        <nav className="flex-1 px-4 py-2 space-y-2 relative z-10 overflow-hidden">

          {navItems.map((item) => (

              <NavLink
                  key={item.label}
                  to={item.path}
                  className={({ isActive }) =>
                      `
                flex
                items-center
                gap-4
                px-4
                py-3.5
                rounded-2xl
                text-sm
                font-semibold
                transition-all
                duration-300
                relative
                overflow-hidden
                ${
                          isActive
                              ? "text-white bg-white/10"
                              : "text-white/75 hover:text-white/80 hover:bg-white/5"
                      }
              `
                  }
              >

                {({ isActive }) => (
                    <>

                      {isActive && (
                          <motion.div
                              layoutId="activeBorderSidebar"
                              className={`
                      absolute
                      left-0
                      top-1/4
                      bottom-1/4
                      w-1
                      rounded-r-full
                      bg-white
                    `}
                          />
                      )}

                      <i
                          className={`
                    bi
                    ${item.icon}
                    text-xl
                    shrink-0
                    transition-transform
                    duration-300
                    ${
                              isActive
                                  ? "scale-110"
                                  : "group-hover:scale-110"
                          }
                  `}
                      ></i>

                      <span
                          className="
                    whitespace-nowrap
                    opacity-0
                    group-hover:opacity-100
                    transition-opacity
                    duration-300
                  "
                      >
                  {item.label}
                </span>
                    </>
                )}
              </NavLink>
          ))}
        </nav>

        {/* THEME TOGGLE */}
        <div
            className={`
          p-4
          border-t
          overflow-hidden
          border-white/10
        `}
        >

          <button
              onClick={toggleTheme}
              className={`
            w-full
            flex hover:cursor-pointer
            items-center
            gap-4
            px-4
            py-3
            rounded-2xl
            text-sm
            font-semibold
            transition-all
            text-white hover:bg-white/10
          `}
          >

            <i
                className={`
              bi
              ${
                    isDark
                        ? "bi-sun-fill text-yellow-400"
                        : "bi-moon-fill"
                }
              text-xl
              shrink-0
            `}
            ></i>

            <span
                className="
              whitespace-nowrap
              opacity-0
              group-hover:opacity-100
              transition-opacity
              duration-300
            "
            >
            {isDark ? "Light Mode" : "Dark Mode"}
          </span>
          </button>
        </div>

        {/* USER SECTION */}
        <div
            className={`
          border-t
          relative
          px-4
          py-4
          border-white/10
        `}
            ref={menuRef}
        >

          <div
              className={`
            flex
            items-center
            justify-between
            gap-3
            rounded-2xl
            px-3
            py-3
            bg-white/5
          `}
          >

            {/* USER */}
            <div className="flex items-center gap-3 min-w-0">

              <div
                  className="
                w-11
                h-11
                rounded-2xl
                bg-white/15 text-white
                
                
                flex
                items-center
                justify-center
                
                font-semibold
                shrink-0
              "
              >
                {userData?.name?.charAt(0)?.toUpperCase() || "U"}
              </div>

              <div
                  className="
                opacity-0
                group-hover:opacity-100
                transition-opacity
                duration-300
                min-w-0
              "
              >

                <div
                    className={`
                  text-sm
                  font-semibold
                  truncate
                  text-white
                `}
                >
                  {userData?.name || "User"}
                </div>

                <div
                    className={`
                  text-xs
                  truncate
                  text-white/75
                `}
                >
                  {userData?.email}
                </div>
              </div>
            </div>

            {/* MENU BUTTON */}
            <button
                onClick={() => setMenuOpen(!menuOpen)}
                className={`
              relative
              shrink-0
              opacity-0 group-hover:opacity-100 focus-visible:opacity-100
              w-10
              h-10 hover:cursor-pointer
              rounded-xl
              flex
              items-center
              justify-center
              transition-all
              hover:bg-white/10 text-white/70
            `}
            >
              <i className="bi bi-three-dots"></i>
            </button>
          </div>

          {/* DROPDOWN */}
          {
              menuOpen && (
                  <motion.div
                      initial={{
                        opacity: 0,
                        y: 10,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                      }}
                      exit={{
                        opacity: 0,
                        y: 10,
                      }}
                      className={`
                absolute
                bottom-24
                right-4
                w-52
                rounded-2xl
                border
                backdrop-blur-3xl
                shadow-2xl
                overflow-hidden
                z-50
                border-white/10 bg-field text-white
              `}
                  >



                    <button
                        onClick={handleLogout}
                        className="
                  w-full
                  flex hover:cursor-pointer
                  items-center
                  gap-3
                  px-5
                  py-4
                  text-sm
                  font-medium
                  transition-all
                  text-red-300
                  hover:bg-white/10
                "
                    >
                      <i className="bi bi-box-arrow-right"></i>
                      Logout
                    </button>

                  </motion.div>
              )
          }
        </div>
      </motion.aside>

      <DeleteAccountModal
          isOpen={deleteAccountOpen}
          onClose={() => setDeleteAccountOpen(false)}
      />
      </>
  );
}