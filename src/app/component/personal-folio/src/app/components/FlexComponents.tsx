export default function FlexComponents() {
  return (
    <>
      <div className="flex bg-pink-200 p-8 m-5 space-x-6 rounded-2xl">
        <div className="w-1/3 bg-white p-8 rounded-2xl">
          <h1 className="font-black">Standard</h1>
          <p>Monthly</p>
          <h1 className=" font-black mt-3">$25</h1>
        </div>

        <div className="w-1/3 bg-pink-500 text-white p-8 rounded-2xl">
          <h1 className="font-black ">Popular</h1>
          <p>Monthly</p>
          <h1 className=" font-black mt-3">$25</h1>
        </div>

        <div className="w-1/3 bg-white p-8 rounded-2xl">
          <h1 className="font-black">Premium</h1>
          <p>Monthly</p>
          <h1 className=" font-black mt-3">$25</h1>
        </div>
      </div>
    </>
  );
}
