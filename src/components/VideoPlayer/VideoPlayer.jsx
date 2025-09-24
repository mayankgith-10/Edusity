import React, { useRef } from 'react'
import './VideoPlayer.css'
import video from '../../assets/college-video.mp4'
import video1 from '../../assets/college-video1.mp4'

const VideoPlayer = ({playState, setPlayState}) => {

    const player = useRef(null);

    const stopPlayer = (e)=> {
        if(e.target === player.current) {
            setPlayState(false);
        }
    }

  return (
    <div ref={player} className={`video-player ${playState? '' : 'hide'}`} onClick={stopPlayer}>
      <video src={video1} autoPlay muted controls></video>
    </div>
  )
}

export default VideoPlayer
