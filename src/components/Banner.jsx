import React from "react";

function Banner() {
  return (
    <div
      className="h-[20vh] md:h-[75vh] bg-cover bg-center flex items-end"
      style={{
        backgroundImage:
          "url(https://www.techzilla.it/wp-content/uploads/2022/08/spiderman-remastered-1.jpg)",
      }}
    >
      <div className="text-white text-xl text-center w-full bg-gray-900/60 p-3">
        SPIDER MAN 
      </div>
    </div>
  );
}

export default Banner;
