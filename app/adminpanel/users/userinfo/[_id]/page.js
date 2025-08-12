"use client";

import UserInfoWishList from "@/components/userInfoWishList/UserInfoWishList"
import UserInfoMoviesList from "@/components/userInfoMoviesList/UserInfoMoviesList";
import UserInfoSub from "@/components/userInfoSub/UserInfoSub";
import { useState } from "react";
import { FaStar } from "react-icons/fa6";
import { LuUserRound } from "react-icons/lu";
import { TbTriangleFilled } from "react-icons/tb";

export default function UserInfo() {
  const [tabStatus, setTabStatus] = useState("movies");

  return (
    <>
      <div className="col user-info-page grow-1 sm:pl-20 sm:pr-14 sm:pb-10">
        <div className="user-info overflow-hidden bg-black w-full h-auto sm:rounded-md sm:border border-orange-400 mt-14 sm:mt-28 p-5 relative">
          <span className="pro absolute bg-orange-400 w-36 text-white flex justify-center items-center py-1 rotate-45 -right-10 top-5">
            <FaStar />
          </span>
          <TbTriangleFilled className="absolute text-orange-400 text-2xl -left-3 top-[22px] rotate-90 " />
          <div className="section-header">
            <h1 className="text-white text-xl font-bold mb-0">User info</h1>
          </div>
          <div className="user-info-container mt-2">
            <div className="user-icon-info flex sm:flex-row items-center flex-col gap-5">
              <div className="user-icon-container w-[200px] h-[200px] bg-gray-700 rounded-md flex justify-center items-center">
                <LuUserRound className="text-gray-400 text-5xl" />
              </div>
              <div className="user-info self-start">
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
                  <li className="flex items-center gap-3">
                    <p className="title text-gray-300 font-bold">status : </p>
                    <p className="text-gray-400">active</p>
                  </li>
                </ul>
              </div>
            </div>
            <div className="user-details mt-20">
              <div className="nav flex justify-center items-center">
                <ul className="flex justify-between w-full sm:w-[75%] border-b border-gray-400 p-3">
                  <li
                    onClick={() => setTabStatus("movies")}
                    className={`text-orange-400 cursor-pointer text-sm relative after:absolute after:w-full after:h-1 after:bg-orange-500 after:right-0 after:-bottom-[14px] after:z-10 ${
                      tabStatus != "movies" && "after:hidden !text-gray-400"
                    }`}
                  >
                    movies
                  </li>
                  <li
                    onClick={() => setTabStatus("subscription")}
                    className={`text-orange-400 cursor-pointer text-sm relative after:absolute after:w-full after:h-1 after:bg-orange-500 after:right-0 after:-bottom-[14px] after:z-10 ${
                      tabStatus != "subscription" &&
                      "after:hidden !text-gray-400"
                    }`}
                  >
                    subscription
                  </li>
                  <li
                    onClick={() => setTabStatus("wishlist")}
                    className={`text-orange-400 cursor-pointer text-sm relative after:absolute after:w-full after:h-1 after:bg-orange-500 after:right-0 after:-bottom-[14px] after:z-10 ${
                      tabStatus != "wishlist" && "after:hidden !text-gray-400"
                    }`}
                  >
                    wishlist
                  </li>
                </ul>
              </div>
              <UserInfoMoviesList tabStatus={tabStatus} />
              <UserInfoSub tabStatus={tabStatus} />
              <UserInfoWishList tabStatus={tabStatus} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
