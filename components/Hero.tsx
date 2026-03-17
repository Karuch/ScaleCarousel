import { EmblaScaleCarousel } from "@/components/EmblaScaleCarousel"
import type { VideoSlide } from "@/components/EmblaScaleCarousel"
import { EmblaOptionsType } from "embla-carousel"

const OPTIONS: EmblaOptionsType = { loop: true }

const VIDEO_SLIDES: VideoSlide[] = [
  { id: 1, src: "https://www.w3schools.com/html/mov_bbb.mp4", title: "Cloud autoscaling validation" },
  { id: 2, src: "https://www.w3schools.com/html/movie.mp4", title: "Monitoring alerts validation" },
  { id: 3, src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4", title: "Kubernetes autoscaling validation" },
  { id: 4, src: "https://www.w3schools.com/html/mov_bbb.mp4", title: "Application environment load testing" },
]

export default function Hero() {
  return (
    <section>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-center md:justify-around">
        <div className="hidden md:block">
          <EmblaScaleCarousel slides={VIDEO_SLIDES} options={OPTIONS} />
        </div>
      </div>
    </section>
  )
}