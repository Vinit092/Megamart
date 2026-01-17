import React from "react";
import phone from '../assets/phone5.png'
import cosmetic from '../assets/cosmetic.png'
import washingM from '../assets/washingM.png'
import chair from '../assets/chair.png'
import watch from '../assets/watch.png'
import plant from '../assets/plant.png'
import jwellery from '../assets/jwellery.png'

const Card2 = () => {
  const categories = [
    { id: 1, title: "Mobile", image: phone, active: true },
    { id: 2, title: "Cosmetics", image: cosmetic },
    { id: 3, title: "Electronics", image: washingM },
    { id: 4, title: "Furniture", image: chair },
    { id: 5, title: "Watches", image: watch },
    { id: 6, title: "Decor", image: plant },
    { id: 7, title: "Accessories", image: jwellery },
  ];

  return (
    <div className="px-4 sm:px-6 md:px-20 py-6 mx-auto">
      <div
        className="flex gap-4 sm:gap-6 md:gap-13 
                   overflow-x-auto md:overflow-visible
                   justify-center flex-wrap  "
      >
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="flex flex-col items-center shrink-0 "
          >
           
            <div
              className={`w-26 h-26 sm:w-32 sm:h-32 
                          rounded-full flex items-center mx-auto justify-center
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
                className="w-10 sm:w-22 cursor-pointer"
              />
            </div>

           
            <p className="text-xs sm:text-sm text-gray-700 mt-2 font-medium">
              {cat.title}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Card2;
