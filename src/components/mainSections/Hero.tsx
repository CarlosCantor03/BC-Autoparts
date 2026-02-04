
import ButtonHeros from "../Buttons/ButtonHeros";

export default function Hero() {
  return (
    <>
      <section className="flex flex-row relative bg-gradient-to-b from-[#18191B] to-[#3A3F43] justify-center -gap-10 z-0">
        <div className="w-8/12 mr-45">
          <img src="./src/assets/Hero/Car.png" alt="" />
        </div>
        <div className="flex flex-col justify-center text-white items-center gap-5">
          <h1 className="text-7xl text-end absolute right-2/12 top-3/12 w-4/12">PREMIUM CARS</h1>
          <p className="text-justify absolute right-2/12 top-6/12 w-2/12">Explore our range of premium cars, featuring the latest models and advanced technology</p>
          <div className="absolute top-8/12 right-2/12">
            <ButtonHeros></ButtonHeros>
          </div>
        </div>
      </section>
    </>
  )
}
