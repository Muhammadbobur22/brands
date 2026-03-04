import React from 'react';
import './Audi.css';

const Audi = () => {

const cars = [
  {
    id: 1,
    title: "Audi R8 Spyder",
    pos: "Performance",
    year: 2023,
    price: "$170,000",
    img: "https://i.pinimg.com/736x/01/fc/2d/01fc2d9b30da3975a59b95cf83b5e4dc.jpg"
  },

  {
    id: 2,
    title: "Audi RS E-Tron GT",
    pos: "Top Position",
    year: 2024,
    price: "$147,000",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSu7pNQwvvECzWjY3HNJQwP7CKxjuJjMrFZFw&s"
  },

  {
    id: 3,
    title: "Audi RS7 Sportback",
    pos: "Sportback",
    year: 2023,
    price: "$125,000",
    img: "https://images.unsplash.com/photo-1606152421802-db97b9c7a11b?q=80&w=400"
  },

  {
    id: 4,
    title: "Audi RS6 Avant",
    pos: "Family Sport",
    year: 2023,
    price: "$115,000",
    img: "https://i.pinimg.com/736x/38/0b/96/380b96dcd1ecf1d08ebfeba4ce769c74.jpg"
  },

  // 🚙 SUV Line
  {
    id: 5,
    title: "Audi Q8",
    pos: "Quattro S-Line",
    year: 2024,
    price: "$78,000",
    img: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?q=80&w=400"
  },

  {
    id: 6,
    title: "Audi SQ5",
    pos: "Dynamic SUV",
    year: 2022,
    price: "$65,000",
    img: "https://i.pinimg.com/736x/6d/46/91/6d46913e9b88942f4f8023ce0613ec0e.jpg"
  },

  {
    id: 7,
    title: "Audi Q3 Sportback",
    pos: "City Edition",
    year: 2024,
    price: "$44,000",
    img: "https://wallpaper.forfun.com/fetch/c1/c10756f8d8be67c58ad7394e5dc91a5d.jpeg"
  },

  // 🚘 Luxury Sedan
  {
    id: 8,
    title: "Audi A8 L",
    pos: "Luxury Executive",
    year: 2024,
    price: "$90,000",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNePmTqryJXu99w7gCE5Ug8O_mig2SWJ0GnA&s"
  },

  {
    id: 9,
    title: "Audi A5 Coupe",
    pos: "Premium",
    year: 2023,
    price: "$52,000",
    img: "https://images.unsplash.com/photo-1493238792000-8113da705763?q=80&w=400"
  },

  {
    id: 10,
    title: "Audi TT RS",
    pos: "Compact Sport",
    year: 2021,
    price: "$72,000",
    img: "https://i.pinimg.com/736x/65/d4/63/65d4631a32547eda830d2ff842f9108d.jpg"
  }
];

  return (
    <div className="audi-container">
      {cars.map((car) => (
        <div className="audi-card" key={car.id}>
       
          <div className="image-container">
            <img src={car.img} alt={car.title} />
          </div>
               <div className='audi-title'>{car.title}</div>
          <div className="card-info">
            <span className="position-tag">{car.pos}</span>
            <h2>{car.title}</h2>
            <p>Ishlab chiqarilgan yili: {car.year}</p>
            <p>Kafolat: 3 yil</p>
            <div className="card-footer">
              <span className="price-text">{car.price}</span>
              <button 
                className="buy-button"
              >
                Sotib olish
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Audi;