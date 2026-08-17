import { Swiper, SwiperSlide } from "swiper/react";
import React from "react"
import { Autoplay, Pagination } from "swiper/modules";
import { useNavigate } from "react-router-dom";
import "swiper/css";
import "swiper/css/pagination";

import {
  CarouselWrapper,
  Slide,
  Content,
  Title,
  Description,
  Button,
  Image,
} from "./style";

const slides = [
  {
    id: 1,
    title: "Master Mathematics",
    description:
      "Matematikani o'rganing, testlar bilan mashq qiling va har kuni o'z mahoratingizni oshiring.",
    button: "START",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRoQZnQlB99moLGuRLzfG5SQi7Yf9L2Oa0AWcI4MWwcmQ&s=10",
  },
  {
    id: 2,
    title: "Bilimlaringizni sinab ko'ring",
    description:
      "O'z bilimlaringizni sinab ko'ring va natijalaringizni kuzatib boring.",
    button: "Testdan o'tish",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUL0sETzTh2OqSRSbcWzZLXRYpE8ozWact1nCXd50jcA&s=10",
  },
  {
    id: 3,
    title: "Rivojlanishingizni kuzatib boring",
    description:
      "Natijalarni, yutuqlarni va o'qish jarayonini bir joyda kuzatib boring.",
    button: "Kuzatish",
    image: "https://www.uopeople.edu/wp-content/uploads/2022/06/How-to-Study-for-a-Math-Test-in-10-Easy-Ways-550x385.jpg.webp",
  },
];
;
const Carousel = () => {
  const navigate = useNavigate()
  return (
    <CarouselWrapper>
      <Swiper
        modules={[Autoplay, Pagination]}
        pagination={{ clickable: true }}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
        }}
        loop={true}
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <Slide>
              <Content>
                <Title>{slide.title}</Title>

                <Description>
                  {slide.description}
                </Description>

                <Button onClick={()=> navigate("/tests")}>{slide.button}</Button>
              </Content>

              <Image
                src={slide.image}
                alt={slide.title}
              />
            </Slide>
          </SwiperSlide>
        ))}
      </Swiper>
    </CarouselWrapper>
  );
};

export default Carousel;