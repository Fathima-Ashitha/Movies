import React from 'react'

function Pagination({handleprev, handlenext, page}) {
  return (
    <div className='bg-gray-400 p-4 mt-8 flex justify-center'>
        <div className='flex align-items-center space-x-4'>
            <div onClick={handleprev} className='px-8'><i class="fa-solid fa-arrow-left"></i></div>
            <div className='font-bold'>{page}</div>
            <div onClick={handlenext} className='px-8'><i class="fa-solid fa-arrow-right"></i></div>
            {/* icons from font awesome. script is added to index */}
        </div>
    </div>
  )
}

export default Pagination