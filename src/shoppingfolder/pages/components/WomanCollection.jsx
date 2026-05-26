
import React from 'react'

const WomanCollection = (props) => {
    const { title, image1, image2, image3, image4, image5, image6 } = props.ladiesFashion

    const items = [image1, image2, image3, image4, image5, image6]

    return (
        <div className='collectionSection' style={{ padding: '2px 10px' }}>
            <h2 style={{ margin: '0 0 2px 0' }}>{title}</h2>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                {items.map((img, index) => (
                    <img
                        key={index}
                        src={img}
                        alt={`${title} ${index + 1}`}
                        style={{ width: '220px', height: '270px', objectFit: 'cover', objectPosition: 'center 20%', display: 'block' }}
                    />
                ))}
            </div>
        </div>          
    )
}

export default WomanCollection