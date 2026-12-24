import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const Navbar = ({ onNameClick }) => {
  /* hamburger menu for mobile view */
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav style={{ fontFamily: 'Courier' }} className="relative z-10 flex items-center justify-between gap-4 w-full px-4 py-3">

      {/* name will slide in from the left */}
      <motion.div
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0 }}
        className='flex items-center shrink-0'
      >
        <Link to="/">
          <h1
            onClick={onNameClick} /* handles second animation state */
            className="text-[#00FF00] cursor-pointer hover:text-white text-base sm:text-xl md:text-2xl font-bold whitespace-nowrap">
            Maegan Batorek
          </h1>
        </Link>

      </motion.div>

      {/* hamburger menu button */}
      <button
        type="button"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        aria-label={isMenuOpen ? "Close menu" : "Open menu"}
        aria-expanded={isMenuOpen}
        className="sm:hidden text-[#00FF00] text-2xl border border-[#00FF00] px-3 py-1"
      >
        {isMenuOpen ? "✕" : "☰"}
      </button>

      {/* mobile dropdown menu */}
      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0 }}
          className="absolute top-full right-4 z-50 flex flex-col items-start gap-4 bg-black border border-[#00FF00] p-4 sm:hidden"
        >
          <motion.div
            initial={{ y: -20 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-300 hover:text-white cursor-pointer"
          >
            <Link to="/about" onClick={() => setIsMenuOpen(false)}> About </Link>
          </motion.div>

          <motion.div
            initial={{ y: -20 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-300 hover:text-white cursor-pointer"
          >
            <Link to="/projects" onClick={() => setIsMenuOpen(false)}> Projects </Link>
          </motion.div>

          <motion.div
            initial={{ y: -20 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-300 hover:text-white cursor-pointer"
          >
            <Link to="/contact" onClick={() => setIsMenuOpen(false)}> Contact </Link>
          </motion.div>
        </motion.div>
      )}

      {/* desktop navigation links */}
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0 }}
        className="hidden sm:flex items-center text-base md:text-xl lg:text-2xl ml-auto"
      >
        <motion.div
          initial={{ y: -20 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-gray-300 hover:text-white mx-4 cursor-pointer"
        >
          <Link to="/about" onClick={() => setIsMenuOpen(false)}> About </Link>
        </motion.div>

        <motion.div
          initial={{ y: -20 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-gray-300 hover:text-white mx-4 cursor-pointer"
        >
          <Link to="/projects" onClick={() => setIsMenuOpen(false)}> Projects </Link>
        </motion.div>

        <motion.div
          initial={{ y: -20 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-gray-300 hover:text-white mx-4 cursor-pointer"
        >
          <Link to="/contact" onClick={() => setIsMenuOpen(false)}> Contact </Link>
        </motion.div>
      </motion.div>



    </nav>
  )
}

export default Navbar
