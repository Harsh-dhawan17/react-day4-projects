import {useState, useEffect, useRef} from "react";

function ScrollToSection() {
    const homeRef = useRef(null);
    const aboutRef = useRef(null);
    const contactRef = useRef(null);

    const scrollToSection = (ref) => {
        ref.current.scrollIntoView({ behavior: 'smooth' }); 
    };
    return (
        <div>
            <h1>Scroll To Section Example</h1>
            <nav>
                <button onClick={() => scrollToSection(homeRef)}>Home</button>  
                <button onClick={() => scrollToSection(aboutRef)}>About</button>
                <button onClick={() => scrollToSection(contactRef)}>Contact</button>
            </nav>
            <div ref={homeRef} style={{ height: '100vh', border: '1px solid black', margin: '10px' }}>  
                <h2>Home Section</h2>
            </div>
            <div ref={aboutRef} style={{ height: '100vh', border: '1px solid black', margin: '10px' }}>
                <h2>About Section</h2>
            </div>
            <div ref={contactRef} style={{ height: '100vh', border: '1px solid black', margin: '10px' }}> 
                <h2>Contact Section</h2>
            </div>
        </div>
    );
}   
export default ScrollToSection;
