import { NavLink } from "react-router-dom";

export const Headers=()=>{
    return(
        <div className="main-container">
            <div className="grid navbar-grid">
                <nav>
                    <div className="logo">
                        <NavLink to="/">
                           <h1></h1>
                        </NavLink>
                    </div>
                    <ul>
                        <li><NavLink to="/">Home</NavLink></li>
                        <li><NavLink to="/"></NavLink></li>
                        <li><NavLink to="/about">About</NavLink></li>
                    </ul>
                </nav>
            </div>

        </div>
    )
 };