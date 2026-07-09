import Link from "next/link";
import { FiLogIn } from "react-icons/fi";

function Header() {
  return (
    <header className="my-5 mt-2 flex h-15 items-center justify-between rounded-[5px] bg-[#304ffe] pl-8 pr-5 text-white">
      <div>
        <ul className="flex justify-around list-none gap-9">
          <li className="ml-7.5 mr-2 max-sm:ml-2.5">
            <Link href="/">صفحه اصلی</Link>
          </li>

          <li className="ml-7.5 max-sm:ml-2.5">
            <Link href="/buy-residential">آگهی ها</Link>
          </li>
        </ul>
      </div>

      <div className="bg-[#ffffff] ml-2.5 rounded-[5px] hover:bg-[#304ffe] w-15 flex items-center justify-around ">
        <Link
          href="/signin"
          className="group flex items-center rounded-[5px] px-3 py-2 text-[#304ffe] "
        >
          <FiLogIn className="text-[25px] text-[#304ffe] group-hover:text-[#ffffff]" />
          <span className="mr-1.25 group-hover:text-[#ffffff]   text-[#304ffe]">
            ورود
          </span>
        </Link>
      </div>
    </header>
  );
}

export default Header;
