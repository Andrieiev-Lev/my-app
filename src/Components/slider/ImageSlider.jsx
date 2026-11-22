
import { Swiper, SwiperSlide } from "swiper/react";
import { Mousewheel, FreeMode, EffectCoverflow } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-coverflow";
import "./ImageSlider.css";

function ImageSlider({ images = [] }) {
    return (
        <div className="slider-container">

            <h2 className="slider-title">Beautiful nature</h2>

            <Swiper
                modules={[Mousewheel, FreeMode, EffectCoverflow]}
                effect="coverflow"
                centeredSlides={true}
                slidesPerView={4}
                spaceBetween={0}
                loop={images.length >= 5}
                grabCursor={true}
                mousewheel={{
                    forceToAxis: true,
                }}
                freeMode={false}
                coverflowEffect={{
                    rotate: 0,
                    stretch: 0,
                    depth: 100,
                    modifier: 1,
                    slideShadows: false,
                }}
                className="mySwiper"
            >
                {images.map((image) => (
                    <SwiperSlide
                        key={image.id}
                        className="image-slide"
                    >
                        <img
                            src={image.webformatURL}
                            alt={image.tags}
                        />
                    </SwiperSlide>
                ))}
            </Swiper>

        </div>
    );
}

export default ImageSlider;
