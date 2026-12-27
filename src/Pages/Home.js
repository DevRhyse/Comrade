import { Link } from "react-router-dom"



export function Home(){
    return (
        <div>
            <p>This is Home</p>
            <Link to='/'>Home</Link>
            <p>This is to the Kitchen View</p>
            <Link to='/Kitchen'>Kitchen</Link>
            <p>THis is to the order logs</p>
            <Link to='/Log'>Logs</Link>
            <p>This is to the Resturant Menu</p>
            <Link to='/Menuview'>Menu</Link>
            <p>This is to the seating chart</p>
            <Link to='Seating'>Seating Chart</Link>
        </div>
    )
}