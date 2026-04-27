import { NavLink } from "react-router-dom"
import s from "./Header.module.css";

const Header = () => {
    return (
        <header className={s.header}>
            <p className={s.logo}>Finsweet</p>
            <navigation>
                <NavLink>
                  Home
                </NavLink>
                <NavLink>
                  Blog
                </NavLink>
                <NavLink>
                  About us
                </NavLink>
                 <NavLink>
                  Contact us
                </NavLink>
            </navigation>
            <button type="button" className={s.btn}>Subscribe</button>
        </header>
    )
}

export default Header