export function To360() {
  return (
    <div className="button-right absolute right-[50px]  bottom-[30px] sm:bottom-[57px] z-10">
      <a
        href="https://indigo.view360.se/tour.html"
        target="_blank"
        className="transition-all duration-300 hover:opacity-50"
      >
        <img
          src="/icons/360.svg"
          className="w-10 sm:w-[50px]"
          height="50px"
          width="50px"
          alt="360 View"
        />
      </a>
    </div>
  );
}
