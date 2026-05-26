import React from 'react'

const Footer = () => {
  return (
    <div className='footerSection' style={{ display: 'flex', gap: '10px', padding: '10px' }}>
      <img 
        src="/assets/Assests/footer.png/1.avif" 
        alt="Footer Left"
        style={{ 
          width: '50%', 
          height: '150px', 
          objectFit: 'cover', 
          objectPosition: 'center',
          display: 'block', 
          borderRadius: '10px' 
        }}
      />
      <img 
        src="/assets/Assests/footer.png/2.webp" 
        alt="Footer Right"
        style={{ 
          width: '50%', 
          height: '150px', 
          objectFit: 'contain', 
          objectPosition: 'center',
          display: 'block', 
          borderRadius: '10px' 
        }}
      />
    </div>
  )
}

export default Footer
