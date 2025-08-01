import Button from "./button";

const Body = () => {
  return (
    <div className="h-[165vh] bg-red-100 flex justify-center items-center ">
      {/* Content */}

      <div className="flex flex-col gap-14">
        {/* Texts and buttons */}

        <div className="flex flex-col justify-center items-center">
          <div className=" w-full max-w-[45rem] flex items-center justify-center">
            <h1 className="font-bold text-[#690031] text-6xl">
              Where your teams and AI Coordinate work together
            </h1>
          </div>

          <div className=" mt-4 w-full max-w-[49rem] text-center text-[1.2rem]">
            <p className="text-[#661239]  font-bold">
              See how your work connects to goals while working alongside AI
              that understands your business.
            </p>
          </div>

          <div className="flex  justify-center items-center gap-8 mt-8">
            <Button
              style={
                "bg-[#690031] px-8 py-4 rounded-full font-bold text-2xl text-white "
              }
              text={"Get Started"}
            />
            <Button
              style={
                "border-2 border-[#690031] text-gray-900 font-semibold px-8 py-4 text-2xl rounded-full text-white hover: "
              }
              text={"See how it works"}
            />
          </div>
        </div>

        {/* Images */}
        <div className="w-full max-w-[76rem] overflow-hidden rounded-lg">
          <video
            className="w-full h-auto object-cover"
            src="/videos/video.mp4"
            autoPlay
            muted
            loop
            playsInline
          ></video>
        </div>
      </div>
    </div>
  );
};

export default Body;
