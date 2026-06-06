import React from 'react'
import offers from './offers.js'

function Offer() {
  return (
    <div>
      <div className='container'>
      {
      offers.map((offer,index)=>(
        <article key={index}>
          <img src={offer.url} width='130px' height='150px'/>

          <p><strong>{offer.name}</strong></p>
        </article>
      ))
    }
    </div>
    </div>
  )
}

export default Offer
