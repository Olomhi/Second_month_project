const Sec1 = () => {
  return (
    <div className="flex flex-col mt-8 h-[50vh] justify-center w-full   items-center">
      {/* child */}

      <div className=" flex flex-col w-full max-w-[] justify-between h-full">
        {/* Text */}
        <div className="flex justify-between  w-full">
          <div className="w-[25rem] flex items-center">
            <p className="text-3xl font-bold">
              Trusted by leading organizations worldwide
            </p>
          </div>

          {/* Images */}
          <div className="flex">
            <img
              className="w-[10rem] object-fill"
              src="/Asana_images/asana.com-1753950470893/amazon.jpeg"
              alt=""
            />
            <img
              className="w-[10rem] object-fill"
              src="/Asana_images/asana.com-1753950470893/accenture_1.webp"
              alt=""
            />
            <img
              className="w-[10rem] object-fill"
              src="/Asana_images/asana.com-1753950470893/JJ.jpeg"
              alt=""
            />
            <img
              className="w-[10rem] object-fill"
              src="/Asana_images/asana.com-1753950470893/dell.webp"
              alt=""
            />
            <img
              className="w-[10rem] object-fill"
              src="/Asana_images/asana.com-1753950470893/merck.jpeg"
              alt=""
            />
          </div>
        </div>

        {/*  */}
        <div className="w-full max-w-[46rem]">
          <p className="text-[3rem] leading-[3rem] font-bold">
            See how Asana keeps work moving across use cases
          </p>
        </div>
      </div>
      {/* Section two */}
    </div>
  );
};

export default Sec1;
