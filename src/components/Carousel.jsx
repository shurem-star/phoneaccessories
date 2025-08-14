import React, { useState, useEffect } from "react";

const Carousel = () => {
  const images = [
    "coffee.jpg",
    "tablelap.jpg",
    "iphone14.jpg",
    "lap.jpg",
    "phones.jpg"
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
//   autoplay 
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === images.length - 1 ? 0 : prevIndex + 1
      );
    }, 3000);

    return () => clearInterval(interval); // cleanup on unmount
  }, [images.length]);

  const prevSlide = () => {
    setCurrentIndex(currentIndex === 0 ? images.length - 1 : currentIndex - 1);
  };

  const nextSlide = () => {
    setCurrentIndex(currentIndex === images.length - 1 ? 0 : currentIndex + 1);
  };

  return (
    <div
      style={{
        width: "600px",
        margin: "100px auto",
        position: "relative",
        textAlign: "center",
        width: "100vw",  // full viewport width
        height: "50vh",  // adjust height as needed
        position: "relative",
        overflow: "hidden",
      }}
    >
      <img
        src={images[currentIndex]}
        alt={`Slide ${currentIndex}`}
        style={{ width: "100%", height: "100%", objectFit: "" }}
      />
      <button
        onClick={prevSlide}
        style={{
          position: "absolute",
          top: "50%",
          left: "10px",
          transform: "translateY(-50%)",
          padding: "10px",
          cursor: "pointer",
        }}
        className="carousel-control-prev-icon bg-warning"
      >
        
      </button>
      <button
        onClick={nextSlide}
        style={{
          position: "absolute",
          top: "50%",
          right: "10px",
          transform: "translateY(-50%)",
          padding: "10px",
          cursor: "pointer",
        }}
        className="carousel-control-next-icon bg-warning"
      >
        
      </button>
    </div>
  );
};

export default Carousel;
