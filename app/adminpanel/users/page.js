import SearchBox from "@/components/searchBox/SearchBox";
import UserListCard from "@/components/userListCard/UserListCard";
import { TbTriangleFilled } from "react-icons/tb";

export default function Users() {
  return (
    <>
      <div className="col users-page grow-1 sm:pl-20 sm:pr-14">
        <div className="users-list bg-black w-full h-svh sm:rounded-md sm:border border-gray-400 mt-14 sm:mt-28 p-5 relative sm:h-[82svh]">
          <TbTriangleFilled className="absolute text-orange-400 text-2xl -left-3 top-[22px] rotate-90" />
          <div className="section-header flex justify-between items-center">
            <h1 className="text-white text-lg sm:text-xl font-bold">
              Users list
            </h1>
            <SearchBox serachBy={"username"} />
          </div>
          <div className="users-list-container  rounded-md h-[90%] mt-5 overflow-y-auto scroll">
            <div className="row flex flex-wrap">

              <div className="col w-full lg:w-1/2 p-2">
                <UserListCard role={"admin"} />
              </div>
              <div className="col w-full lg:w-1/2 p-2">
                <UserListCard role={"user"} pro={true} />
              </div>
              <div className="col w-full lg:w-1/2 p-2">
                <UserListCard role={"user"} pro={true} />
              </div>
              <div className="col w-full lg:w-1/2 p-2">
                <UserListCard role={"user"} pro={true} />
              </div>
              <div className="col w-full lg:w-1/2 p-2">
                <UserListCard role={"user"} />
              </div>
              <div className="col w-full lg:w-1/2 p-2">
                <UserListCard role={"user"} pro={true} />
              </div>
              <div className="col w-full lg:w-1/2 p-2">
                <UserListCard role={"user"} pro={true} />
              </div>
              <div className="col w-full lg:w-1/2 p-2">
                <UserListCard role={"user"} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
