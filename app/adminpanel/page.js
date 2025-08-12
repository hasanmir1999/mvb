import PanelInfoCard from "@/components/panelInfoCard/PanelInfoCard";
import { TbTriangleFilled } from "react-icons/tb";
import { BiMoviePlay } from "react-icons/bi";
import { LuUserRound } from "react-icons/lu";
import { PiShootingStarBold } from "react-icons/pi";
import PanelOverViewInfo from "@/components/panelOverViewInfo/PanelOverViewInfo";
export default function AdminPanel() {
  return (
    <>
      <div className="col grow-1 sm:pl-20 sm:pr-14">
        <div className="over-view bg-black w-full min-h-svh sm:min-h-auto sm:rounded-md sm:border border-gray-400 mt-14 sm:mt-28 p-5 relative">
          <TbTriangleFilled className="absolute text-orange-400 text-2xl -left-3 top-[22px] rotate-90" />
          <h1 className="text-white text-lg sm:text-xl font-bold">Over view</h1>
          <PanelOverViewInfo />
          <div className="row flex flex-wrap mt-5">
            <div className="col w-full sm:w-1/2 lg:w-1/4 p-2">
              <PanelInfoCard
                icon={<LuUserRound />}
                title={"Users"}
                count={1000}
                link={"/adminpanel/users"}
              />
            </div>
            <div className="col w-full sm:w-1/2 lg:w-1/4 p-2">
              <PanelInfoCard
                icon={<PiShootingStarBold />}
                title={"Subscribers"}
                count={1000}
                link={"/adminpanel/users"}
              />
            </div>
            <div className="col w-full sm:w-1/2 lg:w-1/4 p-2">
              <PanelInfoCard
                icon={<BiMoviePlay />}
                title={"Movies"}
                count={1000}
                link={"/adminpanel/movies"}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
