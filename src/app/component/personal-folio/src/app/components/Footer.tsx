import Image from "next/image";

export default function Footer() {
  return (
    <>
      <div className="flex  justify-between bg-blue-100 m-8 p-7">
        <div>
          <Image
            src={"/pictures/logo.jpg"}
            width={100}
            height={100}
            alt="logo"
          />
          <h1 className="font-black mt-5">Its my footer</h1>
        </div>
        <div className="flex gap-8">
          <h1 className="underline underline-offset-9 ">heelo</h1>
          <h1 className="underline underline-offset-9">helo</h1>
          <h1 className="underline underline-offset-9">hello</h1>
        </div>
      </div>
    </>
  );
}
