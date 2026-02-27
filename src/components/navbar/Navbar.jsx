import { useLocation, useNavigate, NavLink } from "react-router-dom";

function Navbar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  return (
    <>
      <header className="w-full h-20 bg-emerald-950 text-white flex items-center justify-center sticky top-0 z-50">
        <nav className="w-11/12 flex items-center justify-between mx-auto">
          <h1
            className="text-2xl capitalize font-bold tracking-wide cursor-pointer"
            onClick={() => navigate("/")}
          >
            movie search app
          </h1>
          <ul className="flex items-center justify-center gap-5 capitalize text-lg">
            <li
              className={`text-gray-400 hover:text-white hover:underline ${
                pathname === "/favorites"
                  ? "text-white underline underline-offset-8"
                  : ""
              } underline-offset-8 cursor-pointer transition-all duration-300 ease-in-out`}
            >
              <NavLink to="/favorites">favorites</NavLink>
            </li>
          </ul>
        </nav>
      </header>
    </>
  );
}

export default Navbar;
