import {useState, useEffect, useRef} from "react";
import React from 'react';
import VedioControl from './VedioControl.mp4';

function VedioControls() {
    const [isPlaying, setIsPlaying] = useState(false);
    const videoRef = useRef(null);

    const handlePlay = () => {
        videoRef.current.play();
        setIsPlaying(true);
    };

    const handlePause = () => {
        videoRef.current.pause();
        setIsPlaying(false);
    };

    return (
        <div>
            <h1>Video Controls</h1>   
            <video ref={videoRef} width="400" controls>
                <source  src={VedioControl} type="video/mp4" />
                Your browser does not support HTML video.
            </video>
            <div>
                <button onClick={handlePlay} disabled={isPlaying}>
                    Play
                </button>
                <button onClick={handlePause} disabled={!isPlaying}>
                    Pause 
                </button>
            </div>
        </div>
    );
}
export default VedioControls;