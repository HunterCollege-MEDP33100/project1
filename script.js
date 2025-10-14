gsap.registerPlugin(ScrollTrigger);

gsap.to(".shirt", {
  xPercent: 46.5,
  duration: 1,
  scrollTrigger: {
    trigger: ".shirt",
    start: "top 40%",
    end: "bottom 20%",
    scrub: 3,
    toggleActions: "play none none reverse",
    pin: true, 
  },
  position: "fixed",
});

gsap.to(".pants", {
  xPercent: -45, 
  duration: 1,
  scrollTrigger: {
    trigger: ".pants",
    start: "top 35%",
    end: "bottom 15%",
    scrub: 3,
    toggleActions: "play none none reverse",
    pin: true,
  },
  position: "fixed",
});

gsap.to(".helmet", {
  xPercent: 45, 
  duration: 1,
  scrollTrigger: {
    trigger: ".helmet",
    start: "top 20%",
    end: "bottom 15%",
    scrub: 3,
    toggleActions: "play none none reverse",
    pin: true,
  },
  position: "fixed",
});

gsap.to(".spaceSuit", {
  xPercent: -43, 
  duration: 1,
  scrollTrigger: {
    trigger: ".spaceSuit",
    start: "top 19.5%",
    end: "bottom 15%",
    scrub: 3,
    toggleActions: "play none none reverse",
    pin: true,
  },
  position: "fixed",
});

gsap.to(".rocket", {
  xPercent: 0,
  scrollTrigger: {
    trigger: ".rocket",
    start: "top 20%",
    end: "bottom 84%",
    scrub: 3,
    toggleActions: "play none none reverse",
    pin: true,
  },
  position: "fixed",
});

gsap.to(".rocket2", {
  yPercent: -350,
  duration: 3,
  delay: 1,
  scrollTrigger: {
    trigger: ".rocket2",
    start: "top 40%", 
    toggleActions: "play none none reset",
  },
});

var aud = document.getElementById("ASong").children[0];
  var isPlaying = false;
  aud.pause();

  function playPause() {
    if (isPlaying) {
      aud.pause();
    } else {
      aud.play();
    }
    isPlaying = !isPlaying;
  }