import Image from "next/image";
import React from "react";

const Abouts = () => {
  return (
    <>
      <div id="about">
        <section className="text-gray-600 body-font">
          <div className="container mx-auto flex px-5 py-24 md:flex-row flex-col items-center">
            <div className="lg:max-w-lg lg:w-full md:w-1/2 w-5/6 mb-10 md:mb-0">
              <Image
                className="object-cover object-center rounded mx-auto w-[20rem]"
                alt="hero"
                width={500}
                height={500}
                src={require("../../../public/assets/pictures/masaood.jpeg")}
              />
            </div>
            <div className="lg:flex-grow md:w-1/2 lg:pl-24 md:pl-16 flex flex-col md:items-start md:text-left items-center text-center">
              <h1 className="title-font sm:text-4xl text-3xl mb-4 font-medium text-gray-900">
                About Me
              </h1>
              <p className="mb-5 leading-relaxed">
                I am Masood Ahmed and I am aslo Computer Science Engineer I have
                complete my Bechlor degree in 2025 from university of sindh with
                great CGPA 3.22 I am well educated in my personal Life.
              </p>
              <div className="flex justify-center">
                <a href="/assets/Cv/Masood.Cv.pdf">
                  <button className="inline-flex text-white bg-blue-500 border-0 py-2 px-6 focus:outline-none hover:bg-blue-600 rounded text-lg">
                    View Cv
                  </button>
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Abouts;
