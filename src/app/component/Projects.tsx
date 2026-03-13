import React from "react";
import Link from "next/link";
import Image from "next/image";

const Project = () => {
  return (
    <>
      <div id="Projects">
        <section className="text-gray-600 body-font">
          <div className="container px-5 py-24 mx-auto">
            <div className="flex flex-col text-center w-full mb-20">
              <h1 className="sm:text-3xl text-2xl font-medium title-font mb-4 text-gray-900">
                My Projects
              </h1>
            </div>
            <div className="flex flex-wrap -m-5 -mt-[5rem]">
              {/* Projects */}
              <div className="lg:w-1/3 sm:w-1/2 p-4 cursor-pointer">
                <div className="flex relative">
                  <Image
                    alt="gallery"
                    className="absolute inset-0 w-full h-full object-cover object-center"
                    src={require("../../../public/assets/pictures/pic8.jpg")}
                  />
                  <div className="px-8 py-10 relative z-10 w-full border-4 border-gray-200 bg-white opacity-0 hover:opacity-100">
                    <h2 className="tracking-widest text-sm title-font font-medium text-blue-500 mb-1">
                      Web Design Project
                    </h2>
                    <h1 className="title-font text-lg font-medium text-gray-900 mb-3">
                      WEB DESIGN
                    </h1>
                    <p className="leading-relaxed line-clamp-2">
                      this project for grouth our Company and have a good
                      futures in this projects
                    </p>
                    <Link
                      target="_blank"
                      href={"https://dribbble.com/tags/web-design"}
                    >
                      <p className="leading-relaxed text-blue-500 hover:underline">
                        View Project..
                      </p>
                    </Link>
                  </div>
                </div>
              </div>
              {/* Projects */}
              <div className="lg:w-1/3 sm:w-1/2 p-4 cursor-pointer">
                <div className="flex relative">
                  <Image
                    alt="gallery"
                    className="absolute inset-0 w-full h-full object-cover object-center"
                    src={require("../../../public/assets/pictures/pic.webp")}
                  />
                  <div className="px-8 py-10 relative z-10 w-full border-4 border-gray-200 bg-white opacity-0 hover:opacity-100">
                    <h2 className="tracking-widest text-sm title-font font-medium text-blue-500 mb-1">
                      Quick Deployment Cloud Virtual Private
                    </h2>
                    <h1 className="title-font text-lg font-medium text-gray-900 mb-3">
                      DEPLOYMENT CLOUD
                    </h1>
                    <p className="leading-relaxed line-clamp-2">
                      this project for grouth our Company and have a good
                      futures in this projects
                    </p>
                    <Link
                      target="_blank"
                      href={
                        "https://www.greenwebpage.com/vpshosting.php?gad_source=1&gad_campaignid=19579723591&gbraid=0AAAAADQ5TupK7kAKVtEwBXgi8JCWjeExz&gclid=CjwKCAjwq9rFBhAIEiwAGVAZP_YLyodhuEWjTm1pE9gb712jpCr-Tf7aSvjRNE-wR8Rm0PLtvajp5RoCuK8QAvD_BwE"
                      }
                    >
                      <p className="leading-relaxed text-blue-500 hover:underline">
                        View Project..
                      </p>
                    </Link>
                  </div>
                </div>
              </div>
              {/* Projects */}
              <div className="lg:w-1/3 sm:w-1/2 p-4 cursor-pointer">
                <div className="flex relative">
                  <Image
                    alt="gallery"
                    className="absolute inset-0 w-full h-full object-cover object-center"
                    src={require("../../../public/assets/pictures/pic.webp")}
                  />
                  <div className="px-8 py-10 relative z-10 w-full border-4 border-gray-200 bg-white opacity-0 hover:opacity-100">
                    <h2 className="tracking-widest text-sm title-font font-medium text-blue-500 mb-1">
                      Quick Deployment Cloud Virtual Private
                    </h2>
                    <h1 className="title-font text-lg font-medium text-gray-900 mb-3">
                      DEPLOYMENT CLOUD
                    </h1>
                    <p className="leading-relaxed line-clamp-2">
                      this project for grouth our Company and have a good
                      futures in this projects
                    </p>
                    <Link
                      target="_blank"
                      href={
                        "https://www.greenwebpage.com/vpshosting.php?gad_source=1&gad_campaignid=19579723591&gbraid=0AAAAADQ5TupK7kAKVtEwBXgi8JCWjeExz&gclid=CjwKCAjwq9rFBhAIEiwAGVAZP_YLyodhuEWjTm1pE9gb712jpCr-Tf7aSvjRNE-wR8Rm0PLtvajp5RoCuK8QAvD_BwE"
                      }
                    >
                      <p className="leading-relaxed text-blue-500 hover:underline">
                        View Project..
                      </p>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Project;
