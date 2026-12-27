

export default function Seating() {
  return (
    <div className="bg-black block-screen text-white grid grid-cols-6 grid-rows-5 justify-items-center">
      <div className="col-1 row-5 border-white border solid h-2/5 w-1/2">
        <p className="justify-self-center">Seat 1</p>
      </div>
      <div className="col-2 row-5">
        <p>Seat 2</p>
      </div>
    </div>
  );
}