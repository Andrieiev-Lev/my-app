import user from "../../assets/user.png"
import logo from "../../assets/logo.png"
import "./Nav.css"
function Nav() {
    return (
        <nav className="nav" >
            <div className="nav-container">
                <img className="nav-img" src={logo} alt="" />
                <ul className="nav-ul" >
                    <a className="a" href="#weather">
                        <li className="nav-ul-li">Weather</li>
                    </a>
                    <a className="a" href="#news">
                        <li className="nav-ul-li">News</li>
                    </a>
                    <a className="a" href="#footer">
                        <li className="nav-ul-li">Footer</li>
                    </a>
                </ul>
            </div>
            <div className="nav-div">
                <button className="nav-div-button">Sign Up</button>
                <img src={user} alt="" className="nav-div-img" />
            </div>
        </nav>
    )
}
export default Nav
