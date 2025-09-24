import React from 'react'
import './About.css'
import about_img from '../../assets/about.png'
import about_icon from '../../assets/play-icon.png'


const About = ({setPlayState}) => {
  return (
    <div className='about'>
      <div className="about-left">
        <img src={about_img} alt="" className='about-img'/>
        <img src={about_icon} alt="" className='play-icon' onClick={()=> {setPlayState(true)}}/>
      </div>
      <div className="about-right">
        <h3>ABOUT UNIVERSITY</h3>
        <h2>Nurturing Tomorrow's Leaders Today</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Inventore, laudantium repellat ipsum non itaque voluptatem deleniti velit modi accusamus soluta cum beatae tenetur illum, placeat, in reprehenderit dicta provident ea.</p>
        <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quae totam delectus a ipsam accusantium error at incidunt ipsa corporis eveniet necessitatibus.</p>
        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Dolores aliquam neque itaque suscipit. Soluta tenetur quod mollitia quos praesentium eligendi illum sapiente optio distinctio?</p>
      </div>
    </div>
  )
}

export default About
