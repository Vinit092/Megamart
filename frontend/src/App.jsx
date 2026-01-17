import React from 'react'
import Topbar from './components/Topbar'
import Navbar from './components/Navbar'
import Categories from './components/Categories'
import HeroSection from './components/HeroSection'
import TopicName from './components/TopicName'
import Card from './components/Card'
import Card2 from './components/Card2'
import Footer from './components/Footer'
import SecTopicName from './components/SecTopicName'
import DailyEss from './components/DailyEss'
import Card4 from './components/Card4'
import Card3 from './components/Card3'
import Brands from './components/Brands'

const App = () => {
  return (
    <>
    <div className='bg-white'>
    <Topbar/>
    <Navbar/>
    <Categories/>
    <HeroSection/>
    <TopicName about={{para: "Grab the best deal on", span: "Smartphones"}}/>
    <Card/>
    <SecTopicName about={{para: "Shop from", span: "Top Categories"}}/>
    <Card2/>
    <Brands about={{para: "Top", span: "Electronics Brands"}}/>
    <Card3/>
    <DailyEss about={{para: "Daily", span: "Essentials"}}/>
    <Card4/>
    <Footer/>
    </div>
    </>
  )
}

export default App
