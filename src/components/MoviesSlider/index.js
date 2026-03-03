import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

function MoviesSlider({children}) {
  const settings = {
    dots: false,
    slidesToShow: 4,
    slidesToScroll: 1,
  }
  console.log(children)
  return <Slider {...settings}>{children}</Slider>
}

export default MoviesSlider
