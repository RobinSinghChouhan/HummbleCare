function NavBar() {
    return <nav className="bg-white fixed border-b py-1 border-green-500 z-40 w-full">
        <div className="flex justify-center sm:justify-between mx-5 sm:mx-10 items-center">
          <div className="flex items-center text-3xl font-bold">
            <img src="/tagline.png" alt="HummbleCare" className="h-10 sm:h-14"/>
            </div>
          <div className="hidden md:flex gap-8 text-sm items-center text-gray-700 font-medium ">
            <a href="#services" className="hover:cursor-pointer hover:text-green-600">Services</a>
            <a href="#about" className="hover:cursor-pointer hover:text-green-600">About</a>
            <a href="#contact" className="hover:cursor-pointer hover:text-green-600">Contact</a>
            <a href="#contact" className="rounded-full bg-green-600 hover:bg-green-800 px-5 py-2 shadow-md text-white hover:cursor-pointer">Get Started</a>
          </div>
        </div>
      </nav>
}
export default NavBar;