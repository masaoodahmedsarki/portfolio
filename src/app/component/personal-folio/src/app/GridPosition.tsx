export default function GridPosition(){

  return(
    <>
       <div className="grid grid-rows-[auto,200px,1fr] grid-cols-1 gap-4 h-screen  m-7">
        <div className="bg-red-600 col-span-1">Header</div>
        <div className="bg-amber-300">Sidebar</div>
        <div className="bg-amber-700">Content</div>
        <div className="bg-amber-950">overlay</div>
      </div>
          
    </>
  );
}