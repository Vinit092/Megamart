import React from "react";
import banner1 from '../assets/banner1.png'
import banner2 from '../assets/banner2.png'
import banner3 from '../assets/banner3.png'


const Card3 = () => {
  const categories = [
    { id: 1, title: "banner1", offer: 'UP to 50% OFF', image: banner1, active: true },
    { id: 2, title: "banner2", offer: 'UP to 50% OFF', image: banner2 },
    { id: 3, title: "banner3", offer: 'UP to 50% OFF' , image: banner3 },
  ];

  return (
    <div className="px-4 sm:px-6 md:px-20 py-6 mx-auto">
      <div
        className="flex gap-4 sm:gap-6 md:gap-10 
                   overflow-x-auto md:overflow-visible
                   justify-center flex-wrap "
      >
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="flex flex-col gap-10 items-center shrink-0"
          >
           
              <img
                src={cat.image}
                alt={cat.title}
                className="lg:w-xs md:w-sm w-sm rounded-2xl cursor-pointer"
              />

          </div>
        ))}
      </div>
    </div>
  );
};

export default Card3;
