"use client"

import Image from "next/image";
import Link from "next/link";
import { useState } from 'react';
import {EventHandler} from "react";

async function makeDataRequest() {
    const res = await fetch('', {});

    const data = await res.json();
    return {data};
}

export default async function Home() {
    return (
        <main>
            <title> Digital Gallery </title>
            <h1 className={"border text-center py-70"}>
                My Preservation Gallery
            </h1>
            <div className={"flex border"}>
                <button className="mx-auto border-2 rounded p-5">
                    Oil Pastel Art
                </button>
                <button className="mx-auto border-2 rounded p-5">
                    Sketchbook Art
                </button>
            </div>
            <div className={"flex border"}>
                <button className="mx-auto border-2 rounded p-5 ">
                    Digital Art
                </button>
            </div>
        </main>
    );
}