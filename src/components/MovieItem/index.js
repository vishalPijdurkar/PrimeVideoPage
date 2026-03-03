import Popup from 'reactjs-popup'
import ReactPlayer from 'react-player'
import {IoMdClose} from 'react-icons/io'
import './index.css'

function MovieItem({thumbnailUrl, videoUrl}) {
  return (
    <Popup
      modal
      className="custom-popup"
      overlayClassName="custom-popup-overlay"
      lockScroll
      trigger={
        <button className="movie-item">
          <img src={thumbnailUrl} alt="thumbnail" className="movie-thumbnail" />
        </button>
      }
    >
      {close => (
        <>
          <div className="full-screen-model">
            <div className="video-player">
              <button
                data-testid="closeButton"
                type="button"
                className="trigger-button"
                onClick={() => close()}
              >
                <IoMdClose size={25} />
              </button>
              <div className="responsive-container">
                <ReactPlayer url={videoUrl} />
              </div>
            </div>
          </div>
        </>
      )}
    </Popup>
  )
}

export default MovieItem
