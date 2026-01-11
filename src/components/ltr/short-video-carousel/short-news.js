"use client";

import { useEffect, useState, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

import apis from "@/services/apis";
import { getPublicShortNewsApi } from "@/services/apis/shortNewsApi";

/* ================= HELPERS ================= */

const WhatsAppIcon = ({ size = 22 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="white"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M20.52 3.48A11.82 11.82 0 0012.04 0C5.41 0 .04 5.37.04 12c0 2.12.56 4.19 1.62 6.02L0 24l6.16-1.62A11.95 11.95 0 0012.04 24C18.67 24 24 18.63 24 12a11.82 11.82 0 00-3.48-8.52zm-8.48 18.5a9.94 9.94 0 01-5.06-1.39l-.36-.22-3.66.96.98-3.57-.24-.37a9.94 9.94 0 01-1.53-5.29c0-5.48 4.47-9.95 9.95-9.95 2.66 0 5.16 1.04 7.04 2.91a9.9 9.9 0 012.91 7.04c0 5.48-4.47 9.95-9.95 9.95zm5.46-7.43c-.3-.15-1.77-.87-2.05-.97-.28-.1-.48-.15-.68.15-.2.3-.78.97-.96 1.17-.18.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.8-1.49-1.79-1.66-2.09-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.68-1.64-.93-2.25-.24-.58-.49-.5-.68-.51h-.58c-.2 0-.52.07-.8.37-.28.3-1.05 1.03-1.05 2.52 0 1.49 1.08 2.93 1.23 3.13.15.2 2.13 3.26 5.16 4.57.72.31 1.28.49 1.72.63.72.23 1.37.2 1.88.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.08-.12-.28-.2-.58-.35z" />
  </svg>
);


const getYoutubeThumbnail = (url) => {
  const match = url?.match(/(?:v=|\/)([0-9A-Za-z_-]{11})/);
  return match
    ? `https://img.youtube.com/vi/${match[1]}/hqdefault.jpg`
    : null;
};

const getThumbnail = (item) => {
  if (item.thumbnail) {
    if (item.thumbnail.startsWith("http")) return item.thumbnail;
    return apis.baseurl.Baseimageurl + item.thumbnail;
  }

  if (item.videoType === "url" && item.video_url?.includes("youtube")) {
    return getYoutubeThumbnail(item.video_url);
  }

  return "/images/placeholder.png";
};

const getVideoSrc = (item) => {
  if (item.videoType === "url" && item.video_url?.includes("youtube")) {
    const id = item.video_url.match(/(?:v=|\/)([0-9A-Za-z_-]{11})/)?.[1];
    return `https://www.youtube.com/embed/${id}?autoplay=1&controls=0&modestbranding=1&rel=0&playsinline=1`;
  }

  return apis.baseurl.Basevideourl + item.video_url;
};

/* ================= ARROW BUTTON ================= */

const ArrowButton = ({ type, visible, onClick }) => {
  const isUp = type === "up";

  if (typeof window !== "undefined" && window.innerWidth < 768) {
    return null; // ❌ hide on mobile
  }

  return (
    <button
      onClick={onClick}
      style={{
        position: "fixed",      // 🔥 fixed so it’s always clickable
        left: 24,               // ✅ LEFT SIDE
        top: isUp ? "45%" : "55%",
        width: 56,
        height: 56,
        borderRadius: "50%",
        background: "rgba(0,0,0,0.7)",
        color: "#fff",
        border: "none",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 26,

        opacity: visible ? 1 : 0,
        transform: visible
          ? "translateY(0)"
          : isUp
          ? "translateY(20px)"
          : "translateY(-20px)",
        transition: "all 0.3s ease",
        pointerEvents: visible ? "auto" : "none",
        zIndex: 10002,          // 🔥 above video & swiper
      }}
    >
      {isUp ? "↑" : "↓"}
    </button>
  );
};




/* ================= COMPONENT ================= */

const ShortNewsSection = () => {
  const [shorts, setShorts] = useState([]);
  const [activeIndex, setActiveIndex] = useState(null);
  const [isMuted, setIsMuted] = useState(false);


  const swiperRef = useRef(null);
  const videoRef = useRef(null);

  /* ---------- FETCH SHORT NEWS ---------- */
  useEffect(() => {
    const fetchShorts = async () => {
      try {
        const res = await getPublicShortNewsApi();
        const filtered =
          res?.shortNews?.filter((s) => s.status === true) || [];
        setShorts(filtered);
      } catch (err) {
        console.error("Failed to load short news", err);
      }
    };

    fetchShorts();
  }, []);
  const getCardHeight = () => {
    if (typeof window === "undefined") return 520;

    if (window.innerWidth < 480) return 520; // 📱 mobile (tall)
    if (window.innerWidth < 768) return 480; // tablet
    return 450; // desktop
  };


  const handleOpen = (item, index) => {
    if (
      item.videoType === "url" &&
      item.video_url?.includes("instagram.com")
    ) {
      window.open(item.video_url, "_blank");
      return;
    }
    setActiveIndex(index);
  };
  const handleCopyLink = (item) => {
    const link =
      item.videoType === "url"
        ? item.video_url
        : apis.baseurl.Basevideourl + item.video_url;

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(link);
    } else {
      const input = document.createElement("input");
      input.value = link;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
    }
  };



  const handleWhatsAppShare = (item) => {
    const link =
      item.videoType === "url"
        ? item.video_url
        : apis.baseurl.Basevideourl + item.video_url;

    const text = encodeURIComponent(item.title + "\n" + link);
    window.open(`https://wa.me/?text=${text}`, "_blank");
  };

  const handleMute = () => {
    setIsMuted((prev) => {
      const next = !prev;
      if (videoRef.current) {
        videoRef.current.muted = next;
      }
      return next;
    });
  };


  const ActionButton = ({ children, onClick }) => (
    <button
      onClick={onClick}
      style={{
        width: 52,
        height: 52,
        borderRadius: "50%",
        background: "rgba(0,0,0,0.7)",
        border: "none",
        color: "#fff",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 22,
      }}
    >
      {children}
    </button>
  );

  useEffect(() => {
    if (activeIndex !== null) {
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
      document.body.style.position = "fixed";
      document.body.style.width = "100%";
    } else {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      document.body.style.position = "";
      document.body.style.width = "";
    }
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex !== null) {
      window.history.pushState({ shortModal: true }, "");
    }
  }, [activeIndex]);

  useEffect(() => {
    const handleBack = (e) => {
      if (activeIndex !== null) {
        e.preventDefault();
        videoRef.current?.pause?.();
        setActiveIndex(null);
      }
    };

    window.addEventListener("popstate", handleBack);

    return () => {
      window.removeEventListener("popstate", handleBack);
    };
  }, [activeIndex]);
  const frameStyle = {
    width: "100vw",
    height: "100vh",
    backgroundColor: "#000",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  };

  const mediaStyle = {
    maxWidth: "100%",
    maxHeight: "100%",
    width: "auto",
    height: "auto",
    objectFit: "contain", // ✅ THIS CREATES TOP/BOTTOM BLACK AREA
  };



  return (
    <section style={{ background: "#fff", padding: "50px 0" }}>
      <div style={{ maxWidth: 1300, margin: "auto", padding: "0 20px" }}>
        {/* HEADER */}
        <div style={{ display: "flex", alignItems: "center", marginBottom: 30 }}>
          <div style={{ flex: 1, height: 1, background: "#ddd" }} />
          <div style={{ display: "flex", gap: 8, padding: "0 16px" }}>
            <span style={{ fontWeight: 700, fontSize: 24 }}>Cut 2 Cut</span>
            <span style={{ fontWeight: 700, fontSize: 24, color: "#c00" }}>
              Shorts
            </span>
          </div>
          <div style={{ flex: 1, height: 1, background: "#ddd" }} />
        </div>

        {/* CAROUSEL */}
        <Swiper
          spaceBetween={18}
          slidesPerView={5}
          grabCursor
          modules={[Navigation]}
          breakpoints={{
            320: { slidesPerView: 1.2 },
            480: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 5 },
          }}
        >
          {shorts.map((item, index) => (
            <SwiperSlide key={item._id || index}>
              <div onClick={() => handleOpen(item, index)}>
                <div
                  style={{
                    height: getCardHeight(),
                    borderRadius: 14,
                    overflow: "hidden",
                  }}
                >
                  <img
                    src={getThumbnail(item)}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>

                <p
                  style={{
                    marginTop: 12,
                    fontSize: 16,
                    fontWeight: 600,
                    lineHeight: 1.45,
                    display: "-webkit-box",
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                  }}
                >
                  {item.title}
                </p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* ================= MODAL ================= */}
      {activeIndex !== null && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.95)",
            zIndex: 9999,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <Swiper
            direction="vertical"
            slidesPerView={1}
            initialSlide={activeIndex}
            allowTouchMove={true}
            simulateTouch={true}
            touchRatio={1}
            resistance={false}
            touchStartPreventDefault={true}
            onSwiper={(swiper) => (swiperRef.current = swiper)}
            onSlideChange={(swiper) => {
              videoRef.current?.pause?.();
              setActiveIndex(swiper.activeIndex);
            }}
            style={{
              width: "100vw",
              height: "100vh",
            }}
          >


            {shorts.map((item, idx) => (
              <SwiperSlide key={idx}>
                <div style={{ width: "100%", height: "100%" }}>
                  <div
                    style={{
                      position: "relative",
                      width: "100vw",
                      height: "100vh",
                      maxWidth: "100%",
                      overflow: "hidden",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    {idx === activeIndex &&
                      (item.videoType === "url" ? (
                        <div
                          style={{
                            position: "relative",
                            width: "100%",
                            objectFit: "cover",
                            height: "100%",
                          }}
                        >
                          {/* YOUTUBE IFRAME */}
                          <iframe
                            src={getVideoSrc(item)}
                            allow="autoplay; encrypted-media"
                            style={{
                              width: "100%",
                              height: "100%",
                              border: "none",
                              objectFit: "cover",
                              aspectRatio: "9 / 16",
                              pointerEvents: "none", // 🚨 IMPORTANT
                            }}
                          />

                          {/* TOUCH CAPTURE LAYER */}
                          <div
                            style={{
                              position: "absolute",
                              inset: 0,
                              zIndex: 5,
                            }}
                          />
                        </div>

                      ) : (
                        <div style={frameStyle}>

                          <video
                            ref={videoRef}
                            src={getVideoSrc(item)}
                            autoPlay
                            playsInline
                            muted={isMuted}
                            controls={false}
                            style={mediaStyle}
                          />


                          {/* TAP TO PAUSE / PLAY */}
                          <div
                            onClick={() => {
                              if (!videoRef.current) return;
                              videoRef.current.paused
                                ? videoRef.current.play()
                                : videoRef.current.pause();
                            }}
                            style={{
                              position: "absolute",
                              inset: 0,
                            }}
                          />
                        </div>
                      ))}

                    {/* ✅ TITLE OVERLAY (BOTTOM) */}
                    {idx === activeIndex && (
  <div
    style={{
      position: "absolute",
      bottom: 20,
      width: "100%",
      display: "flex",
      justifyContent: "center",
      pointerEvents: "none",
      zIndex: 15,
    }}
  >
    <div
      style={{
        width: "90%",
        maxWidth: 420,
        padding: "0 8px",
        color: "#e60000",
      }}
    >
     <p
  style={{
    margin: 0,

    /* 🔥 FONT SIZE */
    fontSize: window.innerWidth < 768 ? 17 : 19,

    /* 🔥 FONT WEIGHT (BOLD) */
    fontWeight: 700,

    lineHeight: 1.35,

    /* 2 LINE LIMIT */
    display: "-webkit-box",
    WebkitLineClamp: 2,
    WebkitBoxOrient: "vertical",
    overflow: "hidden",
    textOverflow: "ellipsis",
    wordBreak: "break-word",

    /* Optional: better readability */
    textShadow: "0 2px 6px rgba(0,0,0,0.6)",
  }}
>
  {item.title}
</p>

    </div>
  </div>
)}


                  </div>

                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          {/* ACTION BUTTONS */}
          <div
            style={{
              position: "absolute",
              right: 12,
              top: "40%",
              transform: "translateY(-50%)",
              display: "flex",
              flexDirection: "column",
              gap: 14,
              zIndex: 20,
            }}

          >
            {/* MUTE */}
            <ActionButton onClick={() => handleMute()}>
              {isMuted ? "🔇" : "🔊"}
            </ActionButton>

            {/* WHATSAPP */}
            <ActionButton
              onClick={() => handleWhatsAppShare(shorts[activeIndex])}
            >
              <WhatsAppIcon />
            </ActionButton>


            {/* SHARE */}
            <ActionButton
              onClick={() => handleCopyLink(shorts[activeIndex])}
            >
              🔗
            </ActionButton>
          </div>

          {/* CLOSE */}
          <button
  onClick={() => {
    videoRef.current?.pause?.();
    setActiveIndex(null);
    window.history.back();
  }}
  style={{
    position: "fixed",        // 🔥 NOT absolute
    top: 16,
    right: 16,
    width: 42,
    height: 42,
    borderRadius: "50%",
    background: "rgba(0,0,0,0.7)",
    color: "#fff",
    border: "none",
    fontSize: 22,
    cursor: "pointer",
    zIndex: 10001,            // 🔥 higher than everything
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  }}
>
  ✕
</button>


          {/* NAV BUTTONS */}
          <ArrowButton
            type="up"
            visible={activeIndex > 0}
            onClick={() => swiperRef.current?.slidePrev()}
          />
          <ArrowButton
            type="down"
            visible={activeIndex < shorts.length - 1}
            onClick={() => swiperRef.current?.slideNext()}
          />
        </div>
      )
      }
    </section >
  );
};

export default ShortNewsSection;
