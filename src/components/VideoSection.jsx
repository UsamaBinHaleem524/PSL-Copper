function VideoSection() {
  return (
    <section id="video" className="video-section">
      <div className="container">
        <h2 className="section-title">See It In Action</h2>
        <div className="video-container">
          <video
            controls
            className="product-video"
            preload="metadata"
          >
            <source src="/video.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </div>
    </section>
  )
}

export default VideoSection
