import Motion from "@/components/ui/motion/Motion";
import { AppRoutes } from "@/data/routes.data";
import Link from "next/link";
import { SetStateAction } from "react";
interface Props {
  setMenu: React.Dispatch<SetStateAction<boolean>>;
  setIsCatalogOpen: React.Dispatch<SetStateAction<boolean>>;
}

export const MobileDownMenu = ({ setMenu, setIsCatalogOpen }: Props) => {
  const handleClick = () => {
    setMenu(false);
    setIsCatalogOpen(false);
  };
  return (
    <Motion y={1} duration={1}>
      <div className="flex flex-col w-full h-full gap-2">
        <Link
          href={`${AppRoutes.IndividualCATALOG}/WOOD`}
          onClick={handleClick}
          className="block w-full text-center p-3 cursor-pointer rounded-2xl border border-blue-200 text-amber-50 hover:text-amber-200 transition duration-300"
        >
          Деревянные
        </Link>
        <Link
          href={`${AppRoutes.IndividualCATALOG}/STEEL`}
          onClick={handleClick}
          className="block w-full text-center p-3 cursor-pointer rounded-2xl border border-blue-200 text-amber-50 hover:text-amber-200 transition duration-300"
        >
          Металлические
        </Link>
        <Link
          href={`${AppRoutes.IndividualCATALOG}/COMBO`}
          onClick={handleClick}
          className="block w-full text-center p-3 cursor-pointer rounded-2xl border border-blue-200 text-amber-50 hover:text-amber-200 transition duration-300"
        >
          Комбинированные
        </Link>
      </div>
    </Motion>
  );
};
