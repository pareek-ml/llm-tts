import React from 'react';
import Player from '../components/Player';

const HomePage = () => {
    return (
        <div>
            <h1>Text-to-Speech</h1>
            <textarea id="text-input" rows="4" cols="50"></textarea>
            <button id="synthesize-btn">Synthesize</button>
            <Player audioSrc="" />
        </div>
    );
};

export default HomePage;
