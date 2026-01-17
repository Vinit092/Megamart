import React from 'react'
import phone1 from '../assets/phone1.png'
import phone2 from '../assets/phone2.png'
import phone3 from '../assets/phone3.png'
import phone4 from '../assets/phone4.png'
import phone5 from '../assets/phone5.png'


const Card = () => {
 const products = [
    {
      id: 1,
      title: "Galaxy S22 Ultra",
      price: "32999",
      oldPrice: "74999",
      save: "32999",
      off: 56,
      image: phone1,
    },
    {
      id: 2,
      title: "Galaxy M13 (4GB | 64GB)",
      price: "10499",
      oldPrice: "14999",
      save: "4500",
      off: 56,
      image: phone2,
    },
    {
      id: 3,
      title: "Galaxy M33 (4GB | 64GB)",
      price: "16999",
      oldPrice: "24999",
      save: "8000",
      off: 56,
      image: phone3,
    },
    {
      id: 4,
      title: "Galaxy M53 (4GB | 64GB)",
      price: "31999",
      oldPrice: "40999",
      save: "9000",
      off: 56,
      image: phone4,
    },
    {
      id: 5,
      title: "Galaxy S22 Ultra",
      price: "67999",
      oldPrice: "85999",
      save: "18000",
      off: 56,
      image: phone5,
    },
  ];

  return (
    <div className="px-10 sm:px-6 md:px-20 py-4 w-sm md:w-3xl mx-auto lg:w-7xl">

      
      <div
        className="grid grid-cols-2 
                   md:grid-cols-3 
                   lg:grid-cols-4 
                   xl:grid-cols-5 
                   gap-6"
      >
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-xl p-4 shadow-sm 
                       hover:shadow-lg transition 
                       relative"
          >
          
            <span className="absolute top-0 right-0 bg-sky-500 
                             text-white text-md font-medium 
                             px-5 py-3 rounded-bl-3xl rounded">
              {product.off}% <br />OFF
            </span>

           
            <img
              src={product.image}
              alt={product.title}
              className='bg-gray-200 rounded-2xl'
            />

  
            <h3 className="text-sm font-semibold text-gray-800 mb-2">
              {product.title}
            </h3>

            
            <div className="flex items-center gap-2 border-b border-gray-300">
              <p className="font-bold text-gray-900">
                ₹{product.price}
              </p>
              <p className="text-gray-400 line-through text-sm">
                ₹{product.oldPrice}
              </p>
            </div>

          
            <p className="text-green-600 text-sm font-medium mt-1">
              Save - ₹{product.save}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Card
