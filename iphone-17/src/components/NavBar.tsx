

function NavBar() {
    return (
        <nav className='fixed top-0 w-full bg-black/90 backdrop-blur-md z-50'>
            <div className='max-w-7xl mx-auto px-6 py-4 flex items-center justify-center gap-8'>
                <a href='#design' className='hover:text-gray-300 cursor-pointer'>Design</a>
                <a href='#camera' className='hover:text-gray-300 cursor-pointer'>Câmera</a>
                <a href='#performance' className='hover:text-gray-300 cursor-pointer'>Performece</a>
                <a href='#cores' className='hover:text-gray-300 cursor-pointer'>Cores</a>
                <button className='bg-blue-600 hover:bg-blue-700 px-6 py-2 cursor-pointer rounded-full text-white'>Comprar</button>
            </div>
      </nav>
    )
}

export default NavBar