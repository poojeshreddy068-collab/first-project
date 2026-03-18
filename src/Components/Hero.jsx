import React from 'react'
import swiggy from'../images/swiggy.webp'
import zomoto from'../images/zomoto.webp'
import kfc from'../images/kfc_png.webp'
const Hero = () => {
  return (
    <div className='hero'>
        <div className='left'>
            <span className='tittle'>TASTE THE BEST KFC CHIKEN</span>
            <p>KFC Corporation,[6][1] doing business as KFC (an abbreviation of Kentucky Fried Chicken), is an American multinational fast food restaurant chain specializing in Southern fried chicken and chicken sandwiches. Headquartered in Louisville, Kentucky, it is the world's second-largest restaurant chain (as measured by sales) after McDonald's, with over 31,980 locations globally in 150 countries, as of September 2025</p>
            <div className='btns'>
                <button className='btn1'>ORDER NOW</button>
                <button className='btn2'>KFC CHIKEN</button>
            </div>
            <div className='social'>
                <span className='social-1'>Also available on</span>
            </div>
            <div className='social-icons'>
                <img src={swiggy} alt="" />
                <img src={zomoto} alt="" />
            </div>
        </div>
        <div className='right'>
            <img src={kfc} alt=''/>
        </div>

    </div>     
  )
}

export default Hero