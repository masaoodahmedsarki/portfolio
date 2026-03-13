export default function Grid() {
  return (
    <>
      <div className="bg-pink-200 p-5 grid sm:grid-cols-1 md:grid-cols-2  md:gap-7 lg:grid-cols-4 lg:gap-4 xl:grid-cols-4 xl:gap-4 2xl:grid-cols-4 2xl:gap-4">
        <div className="bg-blue-400 p-4 my-4">1</div>
        <div className="bg-blue-400 p-4 my-4">2</div>
        <div className="bg-blue-400 p-4 my-4">3</div>
        <div className="bg-blue-400 p-4 my-4">4</div>
      </div>
    </>
  );
}
