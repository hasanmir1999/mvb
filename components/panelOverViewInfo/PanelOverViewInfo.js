import { LuUserRound } from "react-icons/lu";

export default function PanelOverViewInfo() {
  return (
    <>
      <div className="row flex flex-wrap mt-5 gap-3">
        <div className="col w-full sm:w-auto">
          <div className="icon-container sm:ml-2 w-[200px] h-[200px] bg-gray-800 rounded-md flex justify-center items-center">
            <LuUserRound className="text-gray-400 text-5xl" />
          </div>
        </div>
        <div className="col">
          <div className="info">
            <ul className="flex flex-col gap-2">
              <li className="flex items-center gap-3">
                <p className="title text-gray-300 font-bold">username : </p>
                <p className="text-gray-400">hasanmir</p>
              </li>
              <li className="flex items-center gap-3">
                <p className="title text-gray-300 font-bold">email : </p>
                <p className="text-gray-400">hasan@gmail.com</p>
              </li>
              <li className="flex items-center gap-3">
                <p className="title text-gray-300 font-bold">role : </p>
                <p className="text-gray-400">admin</p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
