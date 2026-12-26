"use client"

import Link from "next/link";
import Image from "next/image";
import {EventHandler, MouseEvent} from "react";
import {useState} from "react";

export default function NavLayout() {
    const [open, isOpened] = useState(false);
    const [hovered,isHovered] = useState(false);

    function handleNav(){
        isOpened(!open);
    }

    function func(){
        return (<ul role={"menu"} data-popover={"menu"}
                    data-popover-placement={"bottom"}
                    className={"flex-1 text-sm border object-left ease-in-out cursor-pointer absolute px-4 mt-10"}>
            <li role={"menuitem"} className={"cursor-pointer py-1"}><Link href={"/oilpastel"}> Oil Pastel </Link></li>
            <li role={"menuitem"} className={"cursor-pointer py-1"}><Link href={"/sketch"}> Sketchbook </Link></li>
            <li role={"menuitem"} className={"cursor-pointer py-1"}><Link href={"/digital"}> Digital </Link></li>
        </ul>);
    }

    return (
            <div>
                <nav className={"flex"}>
                    <Link href={"/"} className={"px-5 py-2 hover:bg-gray-500"}> Home </Link>
                    <Link href={"/about"} className={"px-5 py-2 hover:bg-gray-500"}> About </Link>
                    <div onClick={handleNav} onMouseOver={() => isHovered(true)} onMouseLeave={() => isHovered(false)}
                         className={"px-5 py-2 cursor-pointer bg-none hover:bg-gray-500 active:bg-gray-500 relative"}>
                        Artworks
                    </div>
                    <div onMouseOver={() => isHovered(true)} onMouseLeave={() => isHovered(false)}
                         className={"-mx-26"}>{(open || hovered) && func()}</div>
                </nav>
            </div>
    );
}