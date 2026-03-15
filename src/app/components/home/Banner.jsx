import { fontBangla } from '@/app/layout';
import Image from 'next/image';
import React from 'react';

const Banner = () => {
  return (
    <div className="flex justify-between items-center">
      <div className="flex-1 space-y-3">
        <h2 className={`${fontBangla.className} text-5xl font-bold leading-15`}>
          আপনার শিশুকে দিন একটি <br />
          <span className="text-primary">সুন্দর ভবিষ্যৎ</span>
        </h2>
        <p>Buy every toy with up to 15 % discount</p>
        <button className="btn btn-primary btn-outline">Explore Products</button>
      </div>
      <div className="flex-1 flex justify-center">
        <Image
          src={"/assets/hero.png"}
          alt="Buy every toy with up to 15 % discount"
          width={500}
          height={400}
        />
      </div>
    </div>
  );
};

export default Banner;