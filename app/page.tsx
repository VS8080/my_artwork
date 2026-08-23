import Image from "next/image";

export default function Home() {
  return (
      <div>
          <title> Digital Gallery </title>
            <nav>
              About + Contact
            </nav>
          <h1 className={"border text-center py-70"}>
            My Preservation Gallery
          </h1>
                <div className={"flex border"}>
                    <button className="mx-auto border-2 rounded p-5">
                        Oil Pastel Art
                    </button>
                    <button className="mx-auto border-2 rounded p-5">
                        Sketchbook Art
                    </button>
                </div>
                <div className={"flex border"}>
                    <button className="mx-auto border-2 rounded p-5 ">
                        Digital Art
                    </button>
                </div>
      </div>
  );
}
