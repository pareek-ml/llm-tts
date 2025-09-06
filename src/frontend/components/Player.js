import React from 'react';

const Player = ({ audioSrc }) => {
    return (
        <audio controls src={audioSrc}>
            Your browser does not support the audio element.
        </audio>
    );
};

export default Player;
