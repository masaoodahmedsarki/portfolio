"use client";
import { useState } from "react";

export default function TodoApp() {
  const [todos, setTodos] = useState([
    { movie: "Tarzan movie", id: 1 },
    { movie: "Mission Impossible", id: 2 },
  ]);

  const [inputVal, setInput] = useState("");
  return (
    <>
      <div className="w-4xl mx-auto p-5">
        <h1 className="text-center text-[40px] underline">Todo App</h1>
        <div className="flex justify-between gap-4 mt-5">
          {/* input dev */}
          <input
            type="text"
            // onChange={(e) => setInput(e.target)}
            className="w-[80%] p-2 ml-3 text-lg border-b focus:outline-none"
            placeholder="Write movie name"
          />
          <input
            className="w-[20%] p-2 ml-3 text-lg border-b focus:outline-none"
            placeholder="Write Id"
          />
          <button className="bg-blue-600 hover:bg-blue-400 hover:text-emerald-950 text-white w-[20%] p-2 rounded">
            Add Movie
          </button>
        </div>
        {/* input div end */}

        <h1 className="text-center text-[40px] underline mt-5">Movies list</h1>
        {/* movies list */}
        <div className="grid grid-cols-2 gap-5 mt-5">
          {/* grid items */}

          {todos.map((item: any, i: any) => {
            return (
              <>
                <div className="shadow p-4 ">
                  <div className="flex justify-between">
                    <span className="shadow rounded-full h-8 w-8 text-center my-auto">
                      {1 + 1}
                    </span>
                    <span className="shadow rounded-full h-8 w-8 text-center my-auto cursor-pointer text-red-600">
                      X
                    </span>
                  </div>
                  {/* data div */}
                  <div className="mt-5 text[30px] text-gray-700">
                    {item.movie}
                  </div>
                  <div>
                    <h1 className="text-right cursor-pointer">Edit</h1>
                  </div>
                </div>
              </>
            );
          })}
        </div>
      </div>
    </>
  );
}
