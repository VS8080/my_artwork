"use client"

import Image from "next/image";
import Link from "next/link";
import { useState } from 'react';
import {EventHandler} from "react";

export default function About() {
    return (
        <main>
            <title>About Me</title>
            <h1 className={"border p-3 mt-10 text-3xl"}>About</h1>
            <Image src="/vercel.svg" width={100} height={100} alt={"Triangle"} className={"float-right"}/>
            <p className={"border"}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Provident dolor magnam aute aspernatur esse numquam magna in cupiditate mollitia. Velit iusto provident quaerat aliquip lorem quasi ducimus ad elit. Sint inventore sint sint modi tempor quos. Illo veniam architecto dignissimos dolore aspernatur magni ducimus cupiditate. Nulla laboris ratione cupiditate esse ullamco similique fugit beatae dolore odio. Sit duis adipisci beatae corrupti exercitation eius nulla sunt officia veniam quas consequat enim laborum.

                Voluptas magnam aspernatur dignissimos veniam enim reprehenderit non lorem sunt. Ex quae vitae veniam ipsa. Sed ea sunt anim eos velit irure exercitation incididunt quas ea. Vero cillum est nesciunt dignissimos qui odio enim. Est do reprehenderit animi do neque non excepturi reprehenderit cupidatat consequuntur enim. Beatae illo porro vero cupiditate corrupti quae consequuntur voluptate adipisci dignissimos. Explicabo dolore ducimus reprehenderit obcaecati atque magna consequat fugit deleniti do aliquip magnam elit voluptate.

                Iusto porro quaerat sequi beatae adipisci culpa elit lorem consequuntur tempora voluptas voluptas exercitation. Eos sunt ab numquam velit deleniti aut irure. Aute proident illo ratione ipsam magna deserunt sit eius magni incididunt do similique. In provident atque non ea vero atque dolorem vero occaecat irure quaerat voluptatum. Dignissimos quos enim iusto deserunt. Tempora blanditiis ipsa sunt numquam incididunt est. Et enim magnam mollit beatae qui magnam ullamco.
            </p>
        </main>

    );
}