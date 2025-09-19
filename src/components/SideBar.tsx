import { useLocation, useNavigate, useParams } from "react-router-dom";
import logo from "../assets/img/logo.png";
import { useState } from "react";
import { Button } from "./ui/button";
import { Clipboard, LayoutDashboard, LogOut, User } from "lucide-react";

function SideBar({ handleLogout }: { handleLogout: () => void }) {
  const nav = useNavigate();
  const [searchParams] = useState(new URLSearchParams(window.location.search));
  const id = useParams().id;
  const page = useLocation().pathname;
  const name = searchParams.get("name");
  const email = searchParams.get("email");
  return (
    <div className="fixed inset-y-0 left-0 w-auto bg-zinc-50 text-black py-8  pl-8 pr-12 border-r border-zinc-200 shadow-md h-screen flex flex-col">
      <nav className="flex flex-col h-full">
        <img src={logo} className="h-14" />
        <ul className="mt-12 flex flex-col gap-6 text-lg justify-between font-semibold h-full">
          <div className="flex flex-col gap-4">
            <li
              className={`hover:bg-[#ececec] duration-300 transition-all py-2 px-4 rounded-lg cursor-pointer hover:scale-110 hover:ml-3 flex justify-between items-center ${
                page === `/dashboard/${id}` && "scale-110 ml-3 bg-[#ececec]"
              }`}
              onClick={() =>
                nav(`/dashboard/${id}?name=${name}&email=${email}`)
              }
            >
              <p>Dashboard</p>
              <LayoutDashboard />
            </li>
            <li
              className={`hover:bg-[#ececec] duration-300 transition-all py-2 px-4 rounded-lg cursor-pointer hover:scale-110 hover:ml-3 flex justify-between items-center ${
                page === `/todolist/${id}` && "scale-110 ml-3 bg-[#ececec]"
              }`}
              onClick={() => nav(`/todolist/${id}?name=${name}&email=${email}`)}
            >
              <p>Tarefas</p>
              <Clipboard />
            </li>
          </div>
          <div className="flex flex-col gap-4 pb-20">
            <li className="hover:bg-[#ececec] duration-300 transition-all py-2 px-4 rounded-lg cursor-pointer hover:scale-110 hover:ml-3 flex justify-between items-center">
              <p>{name}</p>
              <User />
            </li>
            <li
              className="hover:bg-[#ececec] duration-300 transition-all py-2 px-4 rounded-lg cursor-pointer hover:scale-110 hover:ml-3 flex justify-between items-center"
              onClick={handleLogout}
            >
              <p>Logout</p>
              <LogOut />
            </li>
          </div>
        </ul>
      </nav>
    </div>
  );
}

export default SideBar;
