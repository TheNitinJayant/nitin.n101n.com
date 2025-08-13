import React from 'react'

function AboutCard(props) {
  const { data } = props;
  return (
    <li className='relative flex gap-6 pt-4 pb-4'>
      <div className='before:absolute before:left-[5.5px] before:h-full before:w-[1px] before:bg-black'>
        <div style={{ backgroundColor: 'black', borderRadius: '50%', height: '15px', width: '15px'}}>&nbsp;</div>
      </div>
      <div>
        <div className='flex justify-between items-center'>
          <h3 className='text-xl'>{data.title}</h3>
          <a href={data.link}>-</a>
        </div>
        <p className='text-xs text-gray-500 mt-2'>{data.content}</p>
      </div>
    </li>
  )
}

export default AboutCard