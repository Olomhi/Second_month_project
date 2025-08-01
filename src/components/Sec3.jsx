import Button from "./button";

const Sec3 = () => {
  return (
    <div className="mt-[10rem]">
      {/* Text */}

      <div>
        <h1 className="font-bold text-5xl">
          Connect over 300+ <br /> integrations
        </h1>
        <p className="mt-10 text-xl">
          Asana connects with the enterprise tools your <br /> organization
          already uses, right out of the box
        </p>
      </div>

      {/* Images */}
      <div className="mt-6">
        <Button
          text={"Learn about goals"}
          style={"bg-black px-8 py-3 rounded-full font-bold text-xl text-white"}
        />
      </div>

      {/* Images */}
      <div className="flex gap-8 flex-col mt-10 ">
        {/* 1st batch */}

        <div className="flex  justify-between animate-pulse">
          <img
            src="/Asana_images/asana.com-1753950470893/logo-app-Twilio.svg"
            className="border w-[16rem] h-[8rem] object-fill border-gray-500"
            alt=""
          />
          <img
            src="/Asana_images/asana.com-1753950470893/Google-Drive.svg"
            className="border w-[16rem] h-[8rem] object-fill border-gray-500"
            alt=""
          />
          <img
            src="/Asana_images/asana.com-1753950470893/merck.jpeg"
            alt=""
            className="border w-[16rem] h-[8rem] object-fill border-gray-500"
          />
          <img
            src="/Asana_images/asana.com-1753950470893/Salesforce.svg"
            alt=""
            className="border w-[16rem] h-[8rem] object-fill border-gray-500"
          />
        </div>

        {/* 2nd batch */}

        <div className="flex  justify-between animate-pulse">
          <img
            src="/Asana_images/asana.com-1753950470893/Okta.svg"
            className="border w-[16rem] h-[8rem] object-fill border-gray-500"
            alt=""
          />
          <img
            src="/Asana_images/asana.com-1753950470893/Microsoft-Outlook.svg"
            alt=""
            className="border w-[16rem] h-[8rem] object-fill border-gray-500"
          />
          <img
            src="/Asana_images/asana.com-1753950470893/Zendesk.svg"
            alt=""
            className="border w-[16rem] h-[8rem] object-fill border-gray-500"
          />
          <img
            src="/Asana_images/asana.com-1753950470893/Microsoft-Teams.svg"
            alt=""
            className="border w-[16rem] h-[8rem] object-fill border-gray-500"
          />
        </div>
      </div>
    </div>
  );
};

export default Sec3;
