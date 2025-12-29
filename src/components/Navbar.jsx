import React from 'react';
import { Link } from 'react-router-dom';
import SearchBar from './SearchBar'; 

const Navbar = () => {
    return (
        <header className='bg-gradient-to-b form-black/60 to-transparent fixed w-full z-30'>
            <div className="absolute z-[100] w-full p-4 flex items-center justify-between bg-gradient-to-b from-black/80 to-transparent fixed w-full z-30">
                <Link to="/" className="text-2xl font-bold">
                    MyNetflix
                </Link>
                <div className="flex items-center gap-4">
                    <nav className="hidden md:flex gap-4 text-sm">
                        <a href='#' className="hover:underline">Home</a>

                        <a href='#' className="hover:underline">TV Shows</a>

                        <a href='#' className="hover:underline">Movies</a>

                    </nav>
                    <SearchBar />
                </div>
            </div>
        </header>
    )
}

export default Navbar;
