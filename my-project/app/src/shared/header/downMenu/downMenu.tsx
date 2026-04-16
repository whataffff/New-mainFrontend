import Motion from "@/components/ui/motion/Motion";
import { AppRoutes } from "@/data/routes.data";
import Link from "next/link";

export const DownMenu = () => {
  return (
    <Motion y={1} duration={1}>
      <ul className="absolute left-0 top-full mt-2 w-48 bg-white/4 shadow-lg rounded z-50">
        <li>
          <Link
            href={`${AppRoutes.IndividualCATALOG}/WOOD`}
            className="block px-4 py-4 text-amber-50 transition duration-1000 ease-in-out  hover:text-[rgba(244,150,10,1)]"
          >
            Деревянные
          </Link>
        </li>
        <li>
          <Link
            href={`${AppRoutes.IndividualCATALOG}/STEEL`}
            className="block px-4 py-2  text-amber-50 transition duration-1000 ease-in-out  hover:text-[rgba(244,150,10,1)]"
          >
            Металлические
          </Link>
        </li>
        <li>
          <Link
            href={`${AppRoutes.IndividualCATALOG}/COMBO`}
            className="block px-4 py-2  text-amber-50 transition duration-1000 ease-in-out  hover:text-[rgba(244,150,10,1)]"
          >
            Комбинированные
          </Link>
        </li>
      </ul>
    </Motion>
  );
};
