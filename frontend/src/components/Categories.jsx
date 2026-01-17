import React from 'react'
import downArr from '../assets/downArr.svg'

const Categories = () => {
  const categories = [
    { id: 1, title: 'Groceries' },
    { id: 2, title: 'Premium Fruits' },
    { id: 3, title: 'Home & Kitchen' },
    { id: 4, title: 'Fashion' },
    { id: 5, title: 'Electronics' },
    { id: 6, title: 'Beauty' },
    { id: 7, title: 'Home Improvement' },
    { id: 8, title: 'Sports, Toys & Luggage' },
  ]

  return (
    <>
      <div className="bg-white border-y border-gray-300 px-4 sm:px-6 md:px-20 py-4">
        
        <div
          className="
            grid grid-cols-2
            sm:grid-cols-3
            md:grid-cols-4
            lg:grid-cols-6
            xl:grid-cols-8
            gap-3 md:gap-6
            justify-items-center
          "
        >
          {categories.map((cat) => (
            <div className="dropdown w-full flex justify-center" key={cat.id}>
              
              <div
                tabIndex={0}
                role="button"
                className="
                  btn bg-sky-50 text-black
                  text-xs sm:text-sm
                  w-full max-w-[180px]
                  flex items-center justify-center gap-1
                "
              >
                {cat.title}
                <img src={downArr} className="w-3 sm:w-4" />
              </div>

              <ul
                tabIndex="-1"
                className="
                  dropdown-content menu
                  bg-sky-100 rounded-box
                  z-10 w-52 p-2 shadow-sm
                "
              >
                <li className="text-black text-sm"><a>vinit</a></li>
                <li className="text-black text-sm"><a>Item 2</a></li>
              </ul>

            </div>
          ))}
        </div>

      </div>
    </>
  )
}

export default Categories
