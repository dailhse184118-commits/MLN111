// src/components/ReadySetGo.jsx
import React, { useEffect, useRef } from "react";
import "./ReadySetGo.css";

const ReadySetGo = () => {
  const headingRef = useRef(null);

  useEffect(() => {
    const base = headingRef.current;
    const anime = window.anime; // 👈 lấy từ global

    if (!base || !anime || typeof anime.timeline !== "function") {
      console.warn("anime.js not loaded or invalid");
      return;
    }

    const ml4 = {
      opacityIn: [0, 1],
      scaleIn: [0.2, 1],
      scaleOut: 3,
      durationIn: 800,
      durationOut: 600,
      delay: 500,
    };

    anime
      .timeline({ loop: true })
      .add({
        targets: base.querySelector(".letters-1"),
        opacity: ml4.opacityIn,
        scale: ml4.scaleIn,
        duration: ml4.durationIn,
      })
      .add({
        targets: base.querySelector(".letters-1"),
        opacity: 0,
        scale: ml4.scaleOut,
        duration: ml4.durationOut,
        easing: "easeInExpo",
        delay: ml4.delay,
      })
      .add({
        targets: base.querySelector(".letters-2"),
        opacity: ml4.opacityIn,
        scale: ml4.scaleIn,
        duration: ml4.durationIn,
      })
      .add({
        targets: base.querySelector(".letters-2"),
        opacity: 0,
        scale: ml4.scaleOut,
        duration: ml4.durationOut,
        easing: "easeInExpo",
        delay: ml4.delay,
      })
      .add({
        targets: base.querySelector(".letters-3"),
        opacity: ml4.opacityIn,
        scale: ml4.scaleIn,
        duration: ml4.durationIn,
      })
      .add({
        targets: base.querySelector(".letters-3"),
        opacity: 0,
        scale: ml4.scaleOut,
        duration: ml4.durationOut,
        easing: "easeInExpo",
        delay: ml4.delay,
      })
      .add({
        targets: base.querySelector(".letters-4"),
        opacity: ml4.opacityIn,
        scale: ml4.scaleIn,
        duration: ml4.durationIn,
      })
      .add({
        targets: base.querySelector(".letters-4"),
        opacity: 0,
        scale: ml4.scaleOut,
        duration: ml4.durationOut,
        easing: "easeInExpo",
        delay: ml4.delay,
      })
      .add({
        targets: base,
        opacity: 0,
        duration: 500,
        delay: 500,
      });
  }, []);

  return (
    <h1 ref={headingRef} className="ml4">
      <span className="letters letters-1">Nhóm</span>
      <span className="letters letters-2">Đại Hoàng Nguyên Giang Hân</span>
      <span className="letters letters-3">Xin được phép thuyết trình</span>
      <span className="letters letters-4">Chủ đề: Giai cấp và đấu tranh giai cấp</span>
    </h1>
  );
};

export default ReadySetGo;
