import { FaRegHeart } from "react-icons/fa";
import { FaPlus } from "react-icons/fa6";

export default function Header() {
  return (
    <header className="flex justify-between items-center px-4 py-3 border-b border-gray-200 bg-white sticky top-0 z-10">
      <h1 className="font-semibold text-2xl tracking-tight"><FaPlus /></h1>
      <h1 className="text-3xl tracking-tight " style={{ fontFamily: '"Grand Hotel", cursive', fontWeight: 700 }} >Instagram</h1>
      <h1 className="font-semibold text-2xl tracking-tight"><FaRegHeart /></h1>
    </header>
  );
}
