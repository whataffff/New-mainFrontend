"use client";

import React from "react";
import logo from "./logo.png";
import Image from "next/image";
import Link from "next/link";
import { AppRoutes } from "../../../../data/routes.data";
import { ChevronDown, MenuIcon} from "lucide-react";
import { DownMenu } from "./downMenu/downMenu";
import { MobileDownMenu } from "./downMenu/MobileDownMenu";

export default function Header() {
  const [menu, setMenu] = React.useState<boolean>(false);
  const [isCatalogOpen, setIsCatalogOpen] = React.useState<boolean>(false);
  React.useEffect(() => {
    if (menu) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [menu]);

  const handleClick = () => {
    setIsCatalogOpen(true);
    if (isCatalogOpen) {
      setMenu(false);
      setIsCatalogOpen(false);
    }
  };

  return (
    <header className="relative flex justify-between items-center text-black  md:px-32 bg-transparent drop-shadow-md mb-10  z-50">
      <Link
        href={AppRoutes.HOME}
        className="shrink-0 self-center max-[895px]:pl-4 max-[895px]:-ml-32 max-md:-ml-4 bg-transparent"
      >
        <Image
          width={60}
          height={60}
          src={logo}
          className="hover:scale-105 transition-all bg-transparent"
          alt="Логотип"
          color="white"
        />
      </Link>
      <ul className="hidden sm:flex items-center gap-12 font-semibold text-base">
        <li
          className="relative"
          onMouseEnter={() => setIsCatalogOpen(true)}
          onMouseLeave={() => setIsCatalogOpen(false)}
        >
          <Link
            href={`${AppRoutes.CATALOG}`}
            className="p-3 text-amber-50 transition delay-150 duration-300 ease-in-out cursor-pointer border-b-2 border-transparent hover:border-current"
          >
            Каталог
          </Link>

          {isCatalogOpen && <DownMenu />}
        </li>

        <li>
          <Link
            href={`${AppRoutes.PROJECTS}`}
            className="p-3 text-amber-50 transition delay-150 duration-300 ease-in-out cursor-pointer border-b-2 border-transparent hover:border-current"
          >
            Проекты
          </Link>
        </li>
        <li>
          <Link
            href={AppRoutes.ABOUT}
            className="p-3 text-amber-50 transition delay-150 duration-300 ease-in-out cursor-pointer border-b-2 border-transparent hover:border-current"
          >
            О нас
          </Link>
        </li>
        <li>
          <Link
            href={AppRoutes.CONTACT}
            className="p-3 text-amber-50 transition delay-150 duration-300 ease-in-out cursor-pointer border-b-2 border-transparent hover:border-current"
          >
            Контакты
          </Link>
        </li>
      </ul>

      <i className="sm:hidden cursor-pointer" onClick={() => setMenu(!menu)}>
        {menu ? (
          <ChevronDown width={50} height={50} color="white" />
        ) : (
          <MenuIcon width={40} height={40} color="white" />
        )}
      </i>
      <div
        className={`fixed sm:hidden top-24 left-0 right-0 bottom-0 w-full min-h-[calc(100dvh-6rem)] bg-[rgba(0,0,0,0.87)] flex flex-col items-center pt-4 gap-6 font-semibold text-lg transition-opacity duration-300 overflow-y-auto z-999 ${
          menu
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <Link
          href={AppRoutes.CATALOG}
          onClick={handleClick}
          className="list-none w-full text-center p-4 cursor-pointer rounded-2xl border border-blue-100 text-amber-50 hover:text-amber-200 duration-500 ease-in-out"
        >
          {isCatalogOpen ? "Все лестницы" : "Каталог"}
        </Link>

        {isCatalogOpen && (
          <MobileDownMenu
            setMenu={setMenu}
            setIsCatalogOpen={setIsCatalogOpen}
          />
        )}

        <Link
          href={AppRoutes.PROJECTS}
          onClick={() => setMenu(false)}
          className="list-none w-full text-center p-4 cursor-pointer text-amber-50 rounded-2xl border border-blue-200 hover:text-amber-200 duration-500 ease-in-out"
        >
          Проекты
        </Link>
        <Link
          href={AppRoutes.ABOUT}
          onClick={() => setMenu(false)}
          className="list-none w-full text-center p-4 cursor-pointer text-amber-50 rounded-2xl border border-blue-200 hover:text-amber-200 duration-500 ease-in-out"
        >
          О нас
        </Link>
        <Link
          href={AppRoutes.CONTACT}
          onClick={() => setMenu(false)}
          className="list-none w-full text-center p-4 cursor-pointer text-amber-50 rounded-2xl border border-blue-200 hover:text-black"
        >
          Контакты
        </Link>
      </div>
    </header>
  );
}
