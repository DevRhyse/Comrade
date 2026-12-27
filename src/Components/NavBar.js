import { Link } from "react-router-dom"

export function NavBar(){
    return (

        <div>
            <Link to='/'>
                <button>Home</button>
            </Link>
            <Link to='/Kitchen'>
                <button>Kitchen View</button>
            </Link>
            <Link to='/Log'>
                <button>Order Logs</button>
            </Link>
            <Link to='/Menuview'>
                <button>Resturant Menu</button>
            </Link>
            <Link to='Seating'>
                <button>Seating View</button>
            </Link>
        </div>
    )
}