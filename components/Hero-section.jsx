"use client"

import Image from 'next/image'
import React from 'react'
import { Button } from './ui/button'
import Link from 'next/link'

export default function HeroSection() {
  return (
    <div className=''>
      <section id="home" className="relative ">
        <div className="absolute inset-0">
          <Image
            src="/bg.png"
            alt="Luxury hotel lobby"
            fill
            className="object-cover brightness-[0.3] opacity-90 blur-[2px]"
            priority
          />
        </div>
        <div className="container mx-auto relative z-10 py-32 md:py-48 flex items-center justify-center p-2">
          <div className="flex flex-col items-center">
            <div className="mb-8 text-center text-white max-w-4xl">
              <h1 className="font-serif text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl text-white mb-6">
                Iftin Hotel, Hobyo
              </h1>
              <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-200">
                The perfect balance of luxury, comfort, and value are Iftin Hotel. Your home away from home.
              </p>
              <div className="mt-10 flex gap-6 justify-center">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg">
                  <Link href="#rooms">
                    Explore Rooms
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-black px-8 py-6 text-lg">
                  <Link href="#contact">
                    Contact Us
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
