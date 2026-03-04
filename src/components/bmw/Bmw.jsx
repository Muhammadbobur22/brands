import React from 'react';
import './Bmw.css';

const Bmw = () => {

  const cars = [
  {
    id: 1,
    title: "BMW M8 Competition",
    pos: "Top Performance",
    year: 2024,
    price: "$142,000",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVF2KP2V8F2mUjPfIYmJpcyMCYvkETd6trlQ&s"
  },

  {
    id: 2,
    title: "BMW M5 CS",
    pos: "Limited Edition",
    year: 2023,
    price: "$151,000",
    img: "https://images.unsplash.com/photo-1556189250-72ba954cfc2b?q=80&w=400"
  },

  {
    id: 3,
    title: "BMW M4 Competition",
    pos: "Sport Coupe",
    year: 2023,
    price: "$89,000",
    img: "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?q=80&w=400"
  },

  {
    id: 4,
    title: "BMW i7",
    pos: "Electric Luxury",
    year: 2024,
    price: "$119,000",
    img: "https://www.usnews.com/object/image/00000195-f89c-d9b4-add5-fadd38740000/img-9805.jpeg?update-time=1743632742453&size=responsive300&format=webp"
  },

  {
    id: 5,
    title: "BMW i4",
    pos: "Electric Sport",
    year: 2024,
    price: "$60,000",
    img: "https://mediapool.bmwgroup.com/cache/P9/202105/P90423613/P90423613-the-bmw-i4m50-6-2021-600px.jpg"
  },

  // 🚙 SUV Line
  {
    id: 6,
    title: "BMW X7",
    pos: "Luxury SUV",
    year: 2023,
    price: "$82,000",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSghcWqOg-DwZZ6s8PifcqKTxkJbYoU1brY7g&s"
  },

  {
    id: 7,
    title: "BMW X6 M",
    pos: "Sport SUV",
    year: 2023,
    price: "$128,000",
    img: "https://storage.googleapis.com/trinityrental-e51d5.appspot.com/0_x6m_competition_main_0d72a3072e/0_x6m_competition_main_0d72a3072e.jpeg"
  },

  {
    id: 8,
    title: "BMW X5",
    pos: "Family SUV",
    year: 2024,
    price: "$65,000",
    img: "https://hips.hearstapps.com/hmg-prod/images/2024-bmw-x5-m60i-134-6602d491051b2.jpg?crop=0.686xw:0.514xh;0.152xw,0.341xh&resize=1200:*"
  },

  {
    id: 9,
    title: "BMW X3",
    pos: "City SUV",
    year: 2024,
    price: "$52,000",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjyNTokWAbnOYjq5uw_I8stK12t11sQsa-2Q&s"
  },

  // 🚘 Sedan / Roadster
  {
    id: 10,
    title: "BMW 7 Series",
    pos: "Executive",
    year: 2024,
    price: "$96,000",
    img: "https://avatars.mds.yandex.net/get-verba/216201/2a0000016dfd97a2fadd33031bec5f1eb2af/456x342"
  },

  {
    id: 11,
    title: "BMW 3 Series",
    pos: "Sedan Classic",
    year: 2023,
    price: "$45,000",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5C1qb4d8NySH6ihw82AObr1CAqj3_sg830w&s"
  },

  {
    id: 12,
    title: "BMW Z4",
    pos: "Roadster",
    year: 2022,
    price: "$53,000",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9gcQ7hETuRq54P4Jb2DXZZGHdimE_rUWjvITyVQ&s"
  }
];
  return (
    <div className="bmw-container">
      {cars.map((car) => (
        <div className="bmw-card" key={car.id}>

          <div className="bmw-image">
            <img src={car.img} alt={car.title} />
          </div>

          <div className="bmw-info">
            <span className="bmw-tag">{car.pos}</span>
            <h2>{car.title}</h2>
            <p>Ishlab chiqarilgan yili: {car.year}</p>
            <p>Kafolat: 3 yil</p>

            <div className="bmw-footer">
              <span className="bmw-price">{car.price}</span>
              <button className="bmw-btn">
                Sotib olish
              </button>
            </div>

          </div>
        </div>
      ))}
    </div>
  );
};

export default Bmw;