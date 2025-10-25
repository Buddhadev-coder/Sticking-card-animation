// Ensure the ScrollTrigger plugin is registered
gsap.registerPlugin(ScrollTrigger);

// Animate card1 on scroll. scrollTrigger must be an object — the original file
// had a bare `scrollTrigger` identifier which is a syntax error.
gsap.to('#card1', {
    opacity: 0,
    scale: 0.7,
    ease: 'none',
    scrollTrigger: {
        trigger: '#card1',
        start: 'top 15%',
        end: 'bottom  15%',
        scrub: true,
        markers: false,
        // markers: true // uncomment to see debug markers
    }
});
gsap.to('#card2', {
    opacity: 0,
    scale: 0.7,
    ease: 'none',
    scrollTrigger: {
        trigger: '#card2',
        start: 'top 15%',
        end: 'bottom 15%',
        scrub: true,
        markers: false,
        // markers: true // uncomment to see debug markers
    }
});
gsap.to('#card3', {
    opacity: 0,
    scale: 0.7,
    ease: 'none',
    scrollTrigger: {
        trigger: '#card3',
        start: 'top 15%',
        end: 'bottom 15%',
        scrub: true,
        markers: false,
        // markers: true // uncomment to see debug markers
    }
});
gsap.to('#card4', {
    opacity: 0,
    scale: 0.7,
    ease: 'none',
    scrollTrigger: {
        trigger: '#card4',
        start: 'top 15%',
        end: 'bottom 15%',
        scrub: true,
        markers: false,
        // markers: true // uncomment to see debug markers
    }
});
