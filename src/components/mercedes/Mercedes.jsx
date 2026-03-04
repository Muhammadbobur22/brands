import "./Mercedes.css";

const Mercedes = () => {

  const cars = [
    {
      id: 1,
      title: "Mercedes-AMG GT 63",
      pos: "Top Performance",
      year: 2024,
      price: "$150,000",
      img: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fe/Mercedes-AMG_GT_63_S_%28Facelift%29_1X7A7353.jpg/1280px-Mercedes-AMG_GT_63_S_%28Facelift%29_1X7A7353.jpg"
    },
    {
      id: 2,
      title: "Mercedes S-Class",
      pos: "Luxury Sedan",
      year: 2024,
      price: "$120,000",
      img: "https://stimg.cardekho.com/images/carexteriorimages/930x620/Mercedes-Benz/S-Class/10852/1763536912245/front-left-side-47.jpg"
    },
    {
      id: 3,
      title: "Mercedes G63 AMG",
      pos: "Luxury SUV",
      year: 2023,
      price: "$180,000",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfhXrNCF6S8WNIwhwvMO-lOEd8_9US4zjZYw&s"
    },
    {
      id: 4,
      title: "Mercedes C-Class",
      pos: "Executive",
      year: 2024,
      price: "$55,000",
      img: "https://www.topgear.com/sites/default/files/2021/11/Mercedes_C300D_0000.jpg"
    },
    {
      id: 5,
      title: "Mercedes E-Class",
      pos: "Business",
      year: 2024,
      price: "$65,000",
      img: "https://avatars.mds.yandex.net/get-verba/997355/2a00000187e6a56fc2d2c95326c2b0135d3c/cattouchretcr"
    },
    {
      id: 6,
      title: "Mercedes GLS 600",
      pos: "Maybach Edition",
      year: 2023,
      price: "$170,000",
      img: "https://stimg.cardekho.com/images/carexteriorimages/930x620/Mercedes-Benz/Maybach-GLS/8443/1763536042881/front-left-side-47.jpg"
    },
    {
      id: 7,
      title: "Mercedes CLA 45 AMG",
      pos: "Sport Sedan",
      year: 2023,
      price: "$60,000",
      img: "https://images.clickdealer.co.uk/vehicles/3502/3502359/large1/74113089.jpg"
    },
    {
      id: 8,
      title: "Mercedes GLC",
      pos: "Compact SUV",
      year: 2024,
      price: "$50,000",
      img: "https://img.mercedes-benz-kiev.com/data/lineup/mercedes-benz-gls-x167-suv/mercedes-benz-gls-x167-suv-1.jpg"
    },
    {
      id: 9,
      title: "Mercedes EQS",
      pos: "Electric Luxury",
      year: 2024,
      price: "$110,000",
      img: "https://octane.rent/wp-content/uploads/2023/01/Mercedes-EQS-580-Dark-Blue-1.jpg"
    },
    {
      id: 10,
      title: "Mercedes GLA",
      pos: "City SUV",
      year: 2023,
      price: "$42,000",
      img: "https://www.stratstone.com/-/media/stratstone/blog/2022/our-top-5-mercedes-benz-gla-class-configurations/mercedes-gla-class-sport-1280x720px.jpg?rev=eea7efac5632448aac4b68fedca5b13c&hash=BCA9A497E08F66CB9A0BAB6DA33C4FAD"
    },
    {
      id: 11,
      title: "Mercedes SL Roadster",
      pos: "Convertible",
      year: 2022,
      price: "$95,000",
      img: "https://www.topgear.com/sites/default/files/cars-car/image/2024/07/24C0279_009.jpg"
    },
    {
      id: 12,
      title: "Mercedes A-Class",
      pos: "Compact Sedan",
      year: 2023,
      price: "$38,000",
      img: "https://www.topgear.com/sites/default/files/2023/03/1-Mercedes-A-Class.jpg"
    }
  ];

  return (
    <div className="mercedes-container">
      {cars.map((car) => (
        <div className="mercedes-card" key={car.id}>

          <div className="mercedes-image">
            <img src={car.img} alt={car.title} />
          </div>

          <div className="mercedes-info">
            <span className="mercedes-tag">{car.pos}</span>
            <h2>{car.title}</h2>
            <p>Ishlab chiqarilgan yili: {car.year}</p>
            <p>Kafolat: 3 yil</p>

            <div className="mercedes-footer">
              <span className="mercedes-price">{car.price}</span>
              <button className="mercedes-btn">
                Sotib olish
              </button>
            </div>

          </div>
        </div>
      ))}
    </div>
  );
};

export default Mercedes;