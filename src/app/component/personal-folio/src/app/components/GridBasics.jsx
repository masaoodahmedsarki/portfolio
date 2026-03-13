import Link from "next/link";

export default function GridBasics(){
  return(
    <>
    <div className="grid grid-cols-3 gap-x-8 gap-y-8 p-8">
      <div className="card">
      <img src="https://picsum.photos/400/300" alt="landscape image" />
      <div>
        <h1>Heading</h1>
        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. At, labore. Hic eos  magni similique ducimus, delectus  quae? Nesciunt, praesentium?</p>
        <Link className="link" href={"#"}>Read More</Link>
      </div>
      </div>
       <div className="card">
      <img src="https://picsum.photos/400/300" alt="landscape image" />
      <div>
        <h1>Heading</h1>
        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. At, labore. Hic eos mollitia velit inventore repudiandpraesentium?</p>
        <Link className="link" href={"#"}>Read More</Link>
      </div>
      </div>
       <div className="card">
      <img src="https://picsum.photos/400/300" alt="landscape image" />
      <div>
        <h1>Heading</h1>
        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. At, labore. Hic eos mollitia velit inventore repudiandae blandit praesentium?</p>
        <Link className="link" href={"#"}>Read More</Link>
      </div>
      </div>
       <div className="card">
      <img src="https://picsum.photos/400/300" alt="landscape image" />
      <div>
        <h1>Heading</h1>
        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. At, labore. Hic eos mollitia velit inventore repudiandae blanditiis praesentium?</p>
        <Link className="link" href={"#"}>Read More</Link>
      </div>
      </div>
       <div className="card">
      <img src="https://picsum.photos/400/300" alt="landscape image" />
      <div>
        <h1>Heading</h1>
        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. At, labore. Hic eos mollitia velit inventore repudiannt, praesentium?</p>
        <Link className="link" href={"#"}>Read More</Link>
      </div>
      </div>
       <div className="card">
      <img src="https://picsum.photos/400/300" alt="landscape image" />
      <div>
        <h1>Heading</h1>
        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. At, labore. Hic eos mollitia velit inventore repudiandae blant, praesentium?</p>
        <Link className="link" href={"#"}>Read More</Link>
      </div>
      </div>
    </div>
    </>
  )
}