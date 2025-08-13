import Link from 'next/link'
import React from 'react'

function Navbar() {
  return (
    <nav className="bg-gray-800 p-4 position-sticky top-0 z-50">
      <div className="container mx-auto flex justify-center items-center">
        <ul className="flex justify-center items-center space-x-10">
          <li><Link href="/" className="text-white hover:text-gray-300">Home</Link></li>
          {/* <li><Link href="/about" className="text-white hover:text-gray-300">About</Link></li>
          <li><Link href="/contact" className="text-white hover:text-gray-300">Contact</Link></li> */}
        </ul>
      </div>
    </nav>
  )
}

export default Navbar