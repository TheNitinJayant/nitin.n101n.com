import React from 'react'
import AboutCard from '../about-card/about-card';

function AboutCategory(props) {
    const { data } = props;
  return (
    <div className='w-100 mt-10 mb-10'>
        <div className='flex justify-between items-center mb-7'>
          <h2 className='text-3xl text-gray-700'>{data.label}</h2>
          <span className='display:block'>-</span>
        </div>
        <ul>
            {data.data.map((item, index) => (
                <AboutCard key={`aboutcard${index}`} data={item} />
            ))}
        </ul>
    </div>
  )
}

export default AboutCategory