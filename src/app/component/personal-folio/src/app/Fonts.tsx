import { Caveat } from "next/font/google";

const caveat = Caveat({ subsets: ["latin"] });

export default function Fonts() {
  return (
    <>
      <div className="w-full h-screen bg-slate-300 text-black flex flex-col items-center justify-center text-3xl">
        <h1>Changing font in Next Js Appication</h1>
        <h1>here is Masood for React</h1>
        <h1 className={`${caveat} text-red-900 font-semibold`}>yes my world</h1>
      </div>
    </>
  );
}
