import MoviesSlider from '../MoviesSlider'
import MovieItem from '../MovieItem'
import './index.css'

function PrimeVideo({moviesList}) {
  const actionMovieList = [...moviesList].filter(
    item => item.categoryId === 'ACTION',
  )
  const comedyMovieList = [...moviesList].filter(
    item => item.categoryId === 'COMEDY',
  )
  return (
    <div className="prime-video">
      <div className="header">
        <img
          src="https://assets.ccbp.in/frontend/react-js/prime-video-img.png"
          alt="prime video"
          className="website-logo"
        />
      </div>
      <div className="main">
        <div className="movie-container">
          <h1 className="main-heading">Action Movies</h1>
          <div className="slider-container">
            <MoviesSlider>
              {[...actionMovieList].map(item => (
                <MovieItem
                  key={item.id}
                  thumbnailUrl={item.thumbnailUrl}
                  videoUrl={item.videoUrl}
                />
              ))}
            </MoviesSlider>
          </div>
        </div>
        <div className="movie-container">
          <h1 className="main-heading">Comedy Movies</h1>
          <div className="slider-container">
            <MoviesSlider>
              {[...comedyMovieList].map(item => (
                <MovieItem
                  key={item.id}
                  thumbnailUrl={item.thumbnailUrl}
                  videoUrl={item.videoUrl}
                />
              ))}
            </MoviesSlider>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PrimeVideo
