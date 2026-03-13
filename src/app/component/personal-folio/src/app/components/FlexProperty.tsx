import Image from "next/image";

export default function FlexProperty() {
  return (
    <>
      <div className="flex justify-center p-5 bg-black text-amber-50 ">
        <div className=" px-2 mx-5 hover:font-bold">Home</div>
        <div className=" px-2 mx-5 hover:font-bold">About</div>
        <div className=" px-2 mx-5 hover:font-bold">Contact</div>
      </div>

      <div className="flex flex-wrap">
        <Image
          className="rounded-full"
          src={"/pictures/Facebook.svg"}
          width={300}
          height={100}
          alt="Facebook Logo"
        />
        <p className="flex items-center">Masood Ahmed</p>

        <Image
          className="rounded-full"
          src={"/pictures/Facebook.svg"}
          width={300}
          height={100}
          alt="Facebook Logo"
        />
        <p className="flex items-center">Masood Ahmed</p>

        <Image
          className="rounded-full"
          src={"/pictures/Facebook.svg"}
          width={300}
          height={100}
          alt="Facebook Logo"
        />
        <p className="flex items-center">Masood Ahmed</p>

        <Image
          className="rounded-full"
          src={"/pictures/Facebook.svg"}
          width={300}
          height={100}
          alt="Facebook Logo"
        />
        <p className="flex items-center">Masood Ahmed</p>
      </div>
      <div className="flex space-x-4 pl-4 pr-4 pt-4 pb-4">
        <div className="flex  flex-col w-1/3 h-80 p-7 rounded-2xl mx-auto bg-gray-400">
          <p className="font-bold my-4">##</p>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Recusandae,
            quas obcaecati. Odit odio quis eveniet cum labore modi laudantium
            sit doloremque quam. Qui et iure aperiam cumque sequi necessitatibus
            nostrum.
          </p>
          <p className="font-bold my-4">Masood</p>
        </div>
        <div className="flex flex-col w-1/3 h-80 p-7 rounded-2xl mx-auto bg-gray-400">
          <p className="font-bold my-4">##</p>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Recusandae,
            quas obcaecati. Odit odio quis eveniet cum labore modi laudantium
            sit doloremque quam. Qui et iure aperiam cumque sequi necessitatibus
            nostrum.
          </p>
          <p className="font-bold my-4">Masood</p>
        </div>
        <div className="flex flex-col w-1/3 h-80 p-7 rounded-2xl mx-auto bg-gray-400">
          <p className="font-bold my-4">##</p>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Recusandae,
            quas obcaecati. Odit odio quis eveniet cum labore modi laudantium
            sit doloremque quam. Qui et iure aperiam cumque sequi necessitatibus
            nostrum.
          </p>
          <p className="font-bold my-4">Masood</p>
        </div>
      </div>

      <div className="flex-wrap flex flex-row justify-center p-4">
        <input
          type="Email"
          placeholder="Enter Email"
          className="flex flex-grow border-solid border-2 border-blue-600"
        />
        <button className="bg-blue-600 hover:bg-blue-400 p-2 font-bold text-white">
          Subscribe
        </button>
      </div>
    </>
  );
}
