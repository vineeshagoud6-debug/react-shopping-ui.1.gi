

import React, {useState} from 'react'
import Header from './components/Header'
import Banner from './components/Banner'
import Collections from './components/Collections'
import Footer from './components/Footer'

import {Gents, Ladies} from '../data'
import WomanCollection from './components/WomanCollection'
import LadiesBanner from './components/LadiesBanner'

const MainPage = () => {

  const [gentsFashion, setGentsFashion] = useState(Gents)
  const [ladiesFashion, setLadiesFashion] = useState(Ladies)

  console.log(Gents)

  return (
    <div>
        <Header />
        <Banner />
        <Collections gentsFashion= {gentsFashion} />
        <LadiesBanner />
        <WomanCollection ladiesFashion = {ladiesFashion} />
        <Footer />
    </div>
  )
}

export default MainPage