import Button from "./button";

const Footer = () => {
  return (
    <div className="mt-12 bg-[#690031] h-[170vh]">
      {/* Text Paragraph */}

      <div className="border border-blue-600 h-[50%] flex justify-center items-center">
        <div className="flex items-center flex-col">
          <h1 className="font-bold text-white text-6xl text-center mb-6">
            The only platform that can <br /> support your company at any <br />{" "}
            scale
          </h1>
          <Button
            text={"Get started"}
            style={
              "bg-white px-10 py-3 rounded-full font-bold text-xl text-black"
            }
          />
        </div>
      </div>

      {/* Footer links */}
    </div>
  );
};

export default Footer;
