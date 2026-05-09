import React from 'react'
import Home from '../components/Home'
import Category from '../components/Category'
import DrinkCategory from '../components/DrinkCategory'
import HeroSection from "../components/HeroSection"

export default function LandingPage() {
  return (
    <>
      <Home />
      <Category />
      <DrinkCategory />
      <HeroSection/>
    </>
  )
}