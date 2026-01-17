import React from "react";
import dailyEss from '../assets/DailyEss.png'
import vegitables from '../assets/vegitables.png'
import fruits from '../assets/fruits.png'
import strawberry from '../assets/strawberry.png'
import mango from '../assets/mango.png'
import cherry from '../assets/cherry.png'


const Card4 = () => {
  const categories = [
    { id: 1, title: "Daily Essentials", offer: 'UP to 50% OFF', image: dailyEss, active: true },
    { id: 2, title: "Vegitables", offer: 'UP to 50% OFF', image: vegitables },
    { id: 3, title: "Fruits", offer: 'UP to 50% OFF' , image: fruits },
    { id: 4, title: "Strawberry", offer: 'UP to 50% OFF', image: strawberry },
    { id: 5, title: "Mango", offer: 'UP to 50% OFF', image: mango },
    { id: 6, title: "Cherry", offer: 'UP to 50% OFF', image: cherry },
  ];

  return (
    <div className="px-4 sm:px-6 md:px-20 py-6 mx-auto">
      <div
        className="flex gap-4 sm:gap-6 md:gap-13 
                   overflow-x-auto md:overflow-visible
                   justify-center flex-wrap "
      >
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="flex flex-col items-center shrink-0 "
          >
           
            <div
              className={`w-20 h-20 sm:w-38 sm:h-38 
                          rounded-3xl flex items-center justify-center
                          bg-gray-200 hover:shadow-2xl duration-300
                          ${
                            cat.active
                              ? "border-2 border-sky-500"
                              : "border border-transparent"
                          }`}
            >
              <img
                src={cat.image}
                alt={cat.title}
                className="w-10 sm:w-30 cursor-pointer"
              />
            </div>

           
            <p className="text-xs sm:text-sm text-gray-700 mt-2 font-medium">
              {cat.title}
            </p>
            <p className="text-lg sm:text-md text-gray-700 mt-2 font-bold">
                {cat.offer}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Card4;
