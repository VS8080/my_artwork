"use client"

import Link from "next/link";
import Image from "next/image";
import {EventHandler} from "react";
import {useState} from "react";

export default function NavLayout() {
    const [open, isOpened] = useState(false);
    const [hovered,isHovered] = useState(false);

    function handleNav(){
        isOpened(!open);
    }

    function hoverHav() {
        isHovered(!hovered);
    }

    function func(){
        return (<ul role={"menu"} data-popover={"menu"}
                    data-popover-placement={"bottom"}
                    className={"flex-1 text-sm object-left ease-in-out cursor-pointer border absolute p-2 mt-12"}>
            <li role={"menuitem"} className={"cursor-pointer"}><Link href={"/oilpastel"}> Oil Pastel </Link></li>
            <li role={"menuitem"} className={"cursor-pointer"}><Link href={"/sketch"}> Sketchbook </Link></li>
            <li role={"menuitem"} className={"cursor-pointer"}><Link href={"/digital"}> Digital </Link></li>
        </ul>);
    }

    return (
            <div>
                <nav className={"flex"}>
                    <Link href={"/"} className={"px-5 py-2"}> Home </Link>
                    <Link href={"/about"} className={"px-5 py-2"}> About </Link>
                    {/* Test dropdown here */}
                    <div onClick={handleNav} className={"px-5 py-2 cursor-pointer border bg-none hover:bg-gray-500 active:bg-gray-500 relative"}>
                        Test
                    </div>
                    <div className={"-mx-20"}>{open && func()}</div>

                </nav>
            </div>
    );
}