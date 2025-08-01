const Card = ({ image, title, description, linktext }) => {
  return (
    <div className="flex p-2 cursor-pointer mt-12 hover:bg-slate-50 transition ease-in-out duration-300  justify-between flex-col border border-gray-400 rounded-md w-[18rem] h-[23rem]">
      {/*Part 1 */}
      <div>
        <img src={image} alt="" className="w-[7rem]" />

        <div className="font-bold text-2xl w-full max-w-[16rem]">
          <h1>{title}</h1>
        </div>
        <p className="mt-2 font-semibold text-gray-600">{description}</p>
      </div>

      {/* Part 2 */}

      <div className="flex justify-around  items-center">
        <p className="font-bold text-xl">{linktext}</p>
        <span className="bg-black text-white p-2 rounded-full">
          <i class="fa-solid fa-arrow-right"></i>
        </span>
      </div>
    </div>
  );
};

export default Card;
