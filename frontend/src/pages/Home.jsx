import React from 'react'
// import Mehsular from '../components/Mehsular'
import MehsullarSlider from '../components/MehsullarSlider'
import Hero from '../components/Hero'
import Discount from '../components/Discount'
import Categories from '../components/Categories'
import LikedProducts from '../components/LikedProducts'
import PeopleSay from '../components/PeopleSay'
import YoutubeVideo from '../components/YoutubeVideo'
import LatestStories from '../components/LatestStories'
import Aminastore from '../components/Aminastore'

const Home = () => {
  return (
    <>
       {/* // <Mehsular/> */}
     <Hero/>
  <MehsullarSlider/>
  <Discount/>
  <LikedProducts/>
  <Categories/>
  <PeopleSay/>
  <YoutubeVideo/>
 <LatestStories/>
 <Aminastore/>
    </>
 
  )
}

export default Home