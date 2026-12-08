import { useGSAP } from '@gsap/react';
import gsap from 'gsap/all';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import React, { createContext, useEffect, useRef, useState } from 'react'
export const Allcontext = createContext();
import ProjectData from '../../data/Projects.json'


gsap.registerPlugin(ScrollTrigger)

const Context = ({ children }) => {
    //preloader variables:-
    const [count, setCount] = useState(0);

    const [isLoaded, setIsLoaded] = useState(false);
    const [isDone, setIsDone] = useState(false);

    const wrapperRef = useRef(null);
    const layersRef = useRef([]);
    const counterTextRef = useRef(null);


    const headerRef = useRef(null);
    const heroSec = useRef(null);

    const tl = gsap.timeline();
    

    useEffect(() => {
        if (!isLoaded || count < 100 || isDone) return;

        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                onComplete: () => setIsDone(true),
            });

            tl.to(counterTextRef.current, {
                y: -300,
                delay: 0.3,
                opacity: 0,
                duration: 0.35,
                ease: "power2.in",
            })
                .to(
                    layersRef.current,
                    {
                        yPercent: -100,
                        duration: 0.75,
                        stagger: 0.07,
                        ease: "power3.inOut",
                    },
                    "-=0.1"
                )
                .from(headerRef.current, {
                    y: -50,
                    opacity: 0,
                    duration: 0.8,
                    ease: "power3.out",
                },
                    "-=0.3"
                )
               
        });

        return () => ctx.revert();
    }, [isLoaded, count, isDone]);

    return (
        <Allcontext.Provider value={{
            count,
            setCount, isLoaded, setIsLoaded, setIsDone, isDone, wrapperRef, layersRef, counterTextRef,
            headerRef, heroSec, ProjectData
        }}>
            {children}
        </Allcontext.Provider>
    )
}

export default Context