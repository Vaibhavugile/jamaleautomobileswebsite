import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

const HeroReels = () => {
  return (
    <div style={{ width: "900px", margin: "40px auto" }}>
      <Swiper slidesPerView={3} spaceBetween={20} loop>

        <SwiperSlide>
          <video src="/reel1.mp4" autoPlay muted loop />
        </SwiperSlide>

        <SwiperSlide>
          <video src="/reel2.mp4" autoPlay muted loop />
        </SwiperSlide>

        <SwiperSlide>
          <video src="/reel3.mp4" autoPlay muted loop />
        </SwiperSlide>

      </Swiper>
    </div>
  );
};

export default HeroReels;
