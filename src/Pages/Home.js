


export function Home(){
    return (
        <div className="bg-black block-screen grid">
            <div className="grid-cols-3 grid-rows-5 place-self-center min-w-2/5 min-h-3/5 border-white border solid grid text-white">
                <div className="row-1 col-span-3 border-white border solid w-full h-full p-2">
                    <input className="w-full h-full"></input>
                </div>
                    <button className="row-2 col-1 border-white border solid m-1">1</button>
                    <button className="row-2 col-2 border-white border solid m-1">2</button>
                    <button className="row-2 col-3 border-white border solid m-1">3</button>
                    <button className="row-3 col-1 border-white border solid m-1">4</button>
                    <button className="row-3 col-2 border-white border solid m-1">5</button>
                    <button className="row-3 col-3 border-white border solid m-1">6</button>
                    <button className="row-4 col-1 border-white border solid m-1">7</button>
                    <button className="row-4 col-2 border-white border solid m-1">8</button>
                    <button className="row-4 col-3 border-white border solid m-1">9</button>
                    <button className="row-5 col-span-2 border-white border solid m-1">0</button>
                    <button className="row-5 col-3 border-white border solid m-1">Enter</button>
            </div>
        </div>
    )
}