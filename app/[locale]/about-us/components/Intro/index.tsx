export function Intro() {
  return (
    <section className="py-[3rem] sm:py-[5rem] relative">
      <img
        src="https://seminyak.hotelindigo.com/images/aboutus.png"
        alt="Hotel Indigo Bali design elements"
        className="absolute bottom-[30%] right-0 opacity-20 sm:opacity-100 sm:bottom-[30px] sm:right-[5%] z-[1] w-[150px] sm:w-[200px]"
        width={200}
      />

      <div className="container mx-auto flex relative z-2">
        <div className="font-primary font-light sm:w-[65%]">
          {/* Main introduction block */}
          <div>
            <p className="uppercase text-secondary text-[1rem]">Hotel Indigo</p>
            <h2 className="uppercase text-primary text-[1.2rem] sm:text-[1.5rem] mb-[20px]">
              Your Stylishly Eclectic Beachfront Getaway
            </h2>
            <p className="text-[.9rem]">
              Hotel Indigo Bali Seminyak Beach weaves the vibrant flavors of Bali's most stylish
              beachside neighborhood, Seminyak, into every detail of its eclectic designs and
              inspired services. Experience a unique getaway at one of the best hotels in Seminyak,
              where centuries of tradition meet a stylish contemporary lifestyle.
            </p>
          </div>

          {/* Design story block */}
          <div className="mt-[50px]">
            <p className="uppercase text-secondary text-[1rem]">Our Design Story</p>
            <h2 className="uppercase text-primary text-[1.2rem] sm:text-[1.5rem] mb-[20px]">
              When Centuries of Tradition Meet the Contemporary Lifestyle
            </h2>
            <p className="text-[.9rem]">
              Our design-led concept is infused with local stories and reflects the evocative
              culture of our surroundings. Striking geometric patterns carved in wood make
              distinctive traditional accents throughout the property, and are inspired by the
              Balinese songket weavings that decorate our beautifully crafted living spaces.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
