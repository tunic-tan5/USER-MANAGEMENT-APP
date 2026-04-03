import { NavLink } from "react-router";

function Header() {
  return (
    <nav className="flex flex-col md:flex-row items-center justify-between bg-blue-300 p-3 sm:p-5 gap-3">

      {/* Logo */}
      <img
        className="rounded-full w-14 sm:w-20"
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRs3zLAHONpejzplpqZF-bRzPTzJEyY-r-2GA&s"
        alt="logo"
      />

      {/* Menu */}
      <ul className="flex flex-col md:flex-row gap-2 sm:gap-6 text-sm sm:text-lg w-full md:w-auto text-center">

        <li>
          <NavLink
            to=""
            className={({ isActive }) =>
              `block w-full md:w-auto px-3 py-2 rounded ${
                isActive ? "bg-blue-400 text-white shadow" : ""
              }`
            }
          >
            Home
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/add-user"
            className={({ isActive }) =>
              `block w-full md:w-auto px-3 py-2 rounded ${
                isActive ? "bg-blue-400 text-white" : ""
              }`
            }
          >
            Add User
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/users-list"
            className={({ isActive }) =>
              `block w-full md:w-auto px-3 py-2 rounded ${
                isActive ? "bg-blue-400 text-white" : ""
              }`
            }
          >
            Users List
          </NavLink>
        </li>

      </ul>
    </nav>
  );
}

export default Header;