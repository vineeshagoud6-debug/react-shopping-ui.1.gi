import React from 'react'

const LadiesBanner = () => {
  return (
    <div className='bannerSection'>
      <div className="bannerBox">
        <img 
          src="/assets/Assests/LadiesBanner.gif/1.avif" 
          alt="Ladies Banner"
          style={{ 
            width: '100%', 
            height: '180px', 
            objectFit: 'cover', 
            objectPosition: 'center center',
            display: 'block', 
            borderRadius: '10px' 
          }}
        />
      </div>
    </div>
  )
}

export default LadiesBanner
