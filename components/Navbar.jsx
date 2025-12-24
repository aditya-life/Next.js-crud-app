import Link from "next/link";
import React from "react";

const Navbar = () => {
    return (
        <nav className="bg-slate-700 p-4 text-white">
            <Link href={"/"}>Home</Link> &nbsp;
            <Link href={"/users"}>All Users</Link>
        </nav>
    );
};

export default Navbar;