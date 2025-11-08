import { VideoPlayer } from "./components/video"

const videoPlayerOptions = {
  responsive: true,
  autoplay: true,
  sources: [
    {
      // src: "//vjs.zencdn.net/v/oceans.mp4",
      src: "https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
      type: "video/mp4",
    },
  ],
}

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main
        className="flex w-full max-w-3xl flex-col items-center justify-between bg-white px-16 py-32 sm:items-start
          dark:bg-black"
      >
        <div className="text-3xl font-bold italic">video player</div>
        <div className="w-full max-w-3xl">
          <VideoPlayer options={videoPlayerOptions} />
        </div>
      </main>
    </div>
  )
}
