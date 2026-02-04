import { NavLink } from "react-router";
import Cart from "./Cart";

export default function Header({}: any) {

  const linkBase = "px-2 transition-colors text-white hover:text-[#8DB4FF]";
  const linkActive = "text-amber-200";

  return (
    <header className="bg-[#0B1F5D] sticky top-0 z-50" >
      <div className="mx-auto max-w-7xl p-4 flex items-center justify-between gap-5">
        <img className="h-10 w-auto object-contain" src="./BC_Logo.png" alt="Logo" />

        <nav>
          <ol className="flex items-center gap-6">
            <li>
              <NavLink to="/" className={({ isActive }) => (isActive ? linkActive : linkBase)}>
                Inicio
              </NavLink>
            </li>
            <li>
              <NavLink to="/Services" className={({ isActive }) => (isActive ? linkActive : linkBase)}>
                Servicios
              </NavLink>
            </li>
            <li>
              <NavLink to="/Blog" className={({ isActive }) => (isActive ? linkActive : linkBase)}>
                Blog
              </NavLink>
            </li>
            <li>
              <NavLink to="/About" className={({ isActive }) => (isActive ? linkActive : linkBase)}>
                Acerca de
              </NavLink>
            </li>
            <li>
              <NavLink to="/Contact" className={({ isActive }) => (isActive ? linkActive : linkBase)}>
                Contacto
              </NavLink>
            </li>
            <li>
              <Cart />
            </li>
          </ol>
        </nav>
      </div>
    </header>
  );
}
