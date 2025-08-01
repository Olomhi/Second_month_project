import Button from "./button";

const Sec2 = () => {
  return (
    // cont
    <div className="bg-[#cbefff] mt-14 w-full flex justify-center items-center h-[110vh]">
      {/* child */}
      <div className="w-full h-[85%] flex justify-around">
        {/* f1 */}

        <div className="bg-blue-950 flex relative justify-between pl-4 py-4 flex-col  text-white h-full rounded-lg w-[60%]">
          <div>
            {/* Heading */}
            <div>
              <h1 className="font-bold text-4xl">
                More clarity and <br /> accountability
              </h1>
            </div>
            <div className="mt-10">
              <p>
                Connect strategic goals to the teams that help <br /> achieve
                them. keep your comapany on track with AI <br /> working
                alongside your teams
              </p>
            </div>
          </div>

          <img
            src="/Asana_images/asana.com-1753950470893/1a0e92.gif"
            className="absolute w-[25rem] h-[90%] object-fill top-8 right-0 "
            alt=""
          />

          {/* Buttons */}
          <div>
            <Button
              text={"Learn about goals"}
              style={
                "bg-cyan-300 px-6 py-3 rounded-full font-bold text-xl text-blue-700"
              }
            />
          </div>
        </div>

        {/* f2 */}
        <div className="bg-blue-950 flex justify-between flex-col pl-4 py-4 text-white h-full rounded-lg w-[30%]">
          {/* Heading */}

          <div className="">
            <div>
              <h1 className="font-bold text-3xl">
                Amplify your impact <br /> with AI
              </h1>
            </div>
            <div className=" mt-8">
              <p>
                Let Asana AI handle work for you-with the full <br /> context of
                your buisness-so your teams can <br /> acheive their goals
                faster
              </p>
            </div>
          </div>

          {/* others */}
          <div>
            <Button
              text={"Learn about goals"}
              style={
                "border border-gray-300 px-6 py-3 rounded-full font-bold text-xl text-white"
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sec2;
