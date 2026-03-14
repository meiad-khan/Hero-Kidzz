import Image from "next/image";
import Link from "next/link";
import React from "react";

const Logo = () => {
  return (
    <div>
      <Link href={"/"} className="flex items-center gap-1">
        <Image
          src={"/assets/logo.png"}
          alt="hero-kidzz"
          width={50}
          height={40}
        />
        <h3 className="text-xl font-bold">
          Hero <span className="text-primary">Kidz</span>
        </h3>
      </Link>
    </div>
  );
};

export default Logo;
