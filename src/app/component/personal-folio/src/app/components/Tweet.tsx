import Image from "next/image";

export default function Tweet() {
  return (
    <>
      <div className="bg-white max-w-xl py-2 mx-auto mt-24 p-3 flex">
        <Image
          src={"/pictures/masaood.jpeg"}
          width={50}
          height={50}
          alt="masood"
          className="rounded-full"
        />
        <div className="w-full">
          <div>
            <strong className="text-gray-800 ml-3">Masood Ahmed</strong>
            <span className=" text-gray-700 ml-1">MasoHero@</span>
            <span className=" text-gray-700 ml-1">2025</span>
          </div>
          <div className="ml-3">
            I am Masood I want to know how my tweeter ID work on social media IT
            will be ok on my social media
          </div>
          <div></div>
        </div>
      </div>
    </>
  );
}
