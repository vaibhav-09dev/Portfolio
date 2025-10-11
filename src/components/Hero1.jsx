"use client"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react"
import { FlipWords } from "@/components/ui/flip-words";
import LightRays from './ui/LightRays'
import TargetCursor from "./ui/TargetCursor"
import Image from "next/image"

const Hero1 = () => {
  const words = ["Web Developer", "Freelancer", "Passionate CSE undergrad", "Tech-Driven problem solver"];
  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center">
      <div style={{ width: '100%', height: '900px', position: 'relative' }}>
        <LightRays
          raysOrigin="top-center"
          raysColor="red"
          raysSpeed={1.5}
          lightSpread={0.8}
          rayLength={1.2}
          followMouse={true}
          mouseInfluence={0.1}
          noiseAmount={0.1}
          distortion={0.05}
          className="custom-rays"
        />
        <TargetCursor spinDuration={2} hideDefaultCursor={true} />
        <div className="absolute top-20 right-4 z-10 space-x-4">
          <div className="gap-4 inline-flex md:hidden">
            <a href="https://github.com/vaibhav-09dev" target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="icon" className="border-gray-300 cursor-target  hover:bg-gray-600">
                <Github className="w-5 h-5" />
              </Button>
            </a>
            <a href="https://www.linkedin.com/in/vaibhav-singh-1aaa74327/" target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="icon" className="border-gray-300 cursor-target hover:bg-gray-600">
                <Linkedin className="w-5 h-5" />
              </Button>
            </a>
            <a href="mailto:vabhsingh@gmail.com" target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="icon" className="border-gray-300 cursor-target hover:bg-gray-600">
                <Mail className="w-5 h-5" />
              </Button>
            </a>
          </div>
        </div>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
           <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, delay: 0.5, ease: [0.43, 0.13, 0.23, 0.96] }}
                viewport={{ once: true }}
              >
               <div className="aspect-square mt-6 cursor-target rounded-full border-2 flex items-center justify-center">
  <Image
    src="/p1.jpg?height=500&width=500"
    alt="Profile"
    width={500}
    height={500}
    className="rounded-full object-cover w-full h-full"
  />
</div>
              </motion.div>
          <div className="container mx-auto px-2 text-center">
            <div className="flex flex-col md:flex-row items-center justify-around sm:space-y-8 md:space-y-28 md:space-x-8">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2, ease: [0.43, 0.13, 0.23, 0.96] }}
                className="space-y-6"
              >
                <h1 className="text-3xl sm:text-4xl md:text-8xl font-light text-gray-800 mb-6 mt-10 sm:mt-0">
                  <span
                    className=" font-script text-6xl sm:text-8xl md:text-9xl mt-5 font-bold italic text-[#a50404]"
                   
                  >
                    Vaibhav Singh
                  </span>
                </h1>
                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: 0.4, ease: [0.43, 0.13, 0.23, 0.96] }}
                  className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto font-bold leading-relaxed"
                >
                  I&apos;m a <span className="text-xl md:text-2xl text-red-900 max-w-2xl mx-auto leading-relaxed"><FlipWords words={words} /></span>
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: 0.6, ease: [0.43, 0.13, 0.23, 0.96] }}
                  className="text-lg font-medium cursor-target text-gray-400 max-w-3xl mx-auto"
                >
                  Designing Seamless Digital Solutions for a Connected World...
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: 0.8, ease: [0.43, 0.13, 0.23, 0.96] }}
                  className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8"
                >
                  <div className="gap-4 md:inline-flex hidden">
                    <a href="https://github.com/vaibhav-09dev" target="_blank" rel="noopener noreferrer">
                      <Button variant="outline" size="icon" className="border-gray-300 cursor-target hover:bg-gray-600">
                        <Github className="w-5 h-5" />
                      </Button>
                    </a>
                    <a href="https://www.linkedin.com/in/vaibhav-singh-1aaa74327/" target="_blank" rel="noopener noreferrer">
                      <Button variant="outline" size="icon" className="border-gray-300 cursor-target  hover:bg-gray-600">
                        <Linkedin className="w-5 h-5" />
                      </Button>
                    </a>
                    <a href="mailto:vabhsingh@gmail.com" target="_blank" rel="noopener noreferrer">
                      <Button variant="outline" size="icon" className="border-gray-300 cursor-target hover:bg-gray-600">
                        <Mail className="w-5 h-5" />
                      </Button>
                    </a>
                  </div>
                  <a href="https://drive.google.com/drive/u/2/folders/1CPPW9N3jYZA4R-lRD8JnF4JzYZ3_il6o">
                    <Button size="lg" className="bg-red-900 text-lg cursor-target hover:bg-gray-700 text-white px-8 py-3 md:mb-0 mb-3.5" onClick={scrollToAbout}>
                      Certificates
                    </Button>
                  </a>
                </motion.div>
              </motion.div>
             
            </div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 1, ease: [0.43, 0.13, 0.23, 0.96] }}
              className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
            >
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                className="cursor-pointer"
                onClick={scrollToAbout}
              >
                <ArrowDown className="w-10 h-10 font-bold mb-8 text-gray-400" />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero1