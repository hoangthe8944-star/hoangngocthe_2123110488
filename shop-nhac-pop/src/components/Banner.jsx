import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

export default function Banner() {
    return (
        <Swiper
            className="banner"
            modules={[Navigation, Autoplay]}
            navigation
            autoplay={{ delay: 3000 }}
            loop={true}
        >
            <SwiperSlide>
                <img src="/img/slide_logo_3.jpg" alt="Banner 1"/>
            </SwiperSlide>
            <SwiperSlide>
                <img src="/img/slide_1.jpg" alt="Banner 2"/>
            </SwiperSlide>
        </Swiper>
    );
}
