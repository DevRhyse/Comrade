import { Link } from "react-router-dom"

export function NavBar(){
    return (

        <div>
            <Link to='/' className="px-2">
                <button>Home</button>
            </Link>
            <Link to='/Kitchen' className="px-2">
                <button>Kitchen View</button>
            </Link>
            <Link to='/Log' className="px-2">
                <button>Order Logs</button>
            </Link>
            <Link to='/Menuview' className="px-2">
                <button>Resturant Menu</button>
            </Link>
            <Link to='Seating' className="px-2">
                <button>Seating View</button>
            </Link>
        </div>
    )
}