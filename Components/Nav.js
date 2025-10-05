 import {Link} from "react-router-dom";
 
function Nav(){
    return(
        <div id="nav">
        <Link to="/home" className="nav-link">HOME</Link>
        <Link to="/event" className="nav-link">EVENT</Link>
        <Link to="/welcome" className="nav-link">WELCOME</Link>
        </div>
    )
}
export default Nav;