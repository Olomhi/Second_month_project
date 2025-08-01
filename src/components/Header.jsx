const Header = () => {
  return (
    <div className="w-full h-[4rem] flex justify-center  bg-white shadow-sm">
      <div className="flex justify-between w-full max-w-[80rem] ">
        {/* First part */}

        <div className="w-2/4  flex justify-between">
          {/* Logo */}

          <div className=" flex items-center gap-3 justify-center ">
            <img
              src="/Asana_images/asana.com-1753950470893/asana-logo-favicon.ico"
              alt=""
              className="w-8 "
            />

            <p className=" font-bold text-4xl">asana</p>
          </div>

          {/* Links */}
          <div className="  flex justify-center items-center w-full max-w-[70%]">
            <ul className="flex justify-between w-full">
              <li>
                Product<i class="fa-solid fa-chevron-down"></i>
              </li>
              <li>
                Solutions<i class="fa-solid fa-chevron-down"></i>
              </li>
              <li>
                Resources<i class="fa-solid fa-chevron-down"></i>
              </li>
              <li>
                Pricing <i class="fa-solid fa-chevron-down"></i>
              </li>
            </ul>
          </div>
        </div>

        {/* Second part */}

        <div className=" w-[35%] flex justify-between items-center">
          <i class="fa-solid fa-globe"></i>

          <p className="cursor-pointer hover:font-bold hover:text-black ">
            contact sales
          </p>
          <buttton className="cursor-pointer hover:font-bold hover:text-black ">
            Log in
          </buttton>
          <buttton className="bg-black  text-white px-6 py-2 font-bold rounded-[.2rem] cursor-pointer">
            Get started
          </buttton>
        </div>
      </div>
    </div>
  );
};

export default Header;
