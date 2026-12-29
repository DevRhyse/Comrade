import { Order } from "../Components/Order"

export function Kitchen() {
    return (
        <div className="bg-black block-screen grid grid-rows-2 grid-cols-5 text-white">
            <div className="border-white border solid col-1 row-1">
                <Order/>
            </div>
            <div className="border-white border solid col-2 row-1">

            </div>
            <div className=" border-white border solid col-3 row-1">

            </div>
            <div className="border-white border solid col-4 row-1">

            </div>
            <div className="border-white border solid col-5 row-1">

            </div>
            {/* <div className="border-white border solid col-6 row-1">

            </div> */}
            <div className="border-white border solid col-1 row-2">

            </div>
            <div className="border-white border solid col-2 row-2">

            </div>
            <div className=" border-white border solid col-3 row-2">

            </div>
            <div className="border-white border solid col-4 row-2">

            </div>
            <div className="border-white border solid col-5 row-2">

            </div>
            {/* <div className="border-white border solid col-6 row-2">

            </div> */}
        </div>
    )
}