import './styles.css';
import { gsap } from 'gsap';;

window.addEventListener('DOMContentLoaded', () => {

    // 1. Animación continua y unificada de pulsos de datos en los SVG (Flechas de flujo constante)
    gsap.to('.flow-line-anim', {
        strokeDashoffset: -20,
        duration: 1.0,
        repeat: -1,
        ease: 'none'
    });

    // 2. Timeline estructural para revelado limpio de la interfaz profesional
    const revealTimeline = gsap.timeline();

    revealTimeline.from('.sidebar', {
        x: -40,
        opacity: 0,
        duration: 0.6,
        ease: 'power3.out'
    });

    revealTimeline.from('.dashboard-banner > *', {
        y: 20,
        opacity: 0,
        stagger: 0.1,
        duration: 0.5,
        ease: 'power2.out'
    }, '-=0.3');

    revealTimeline.from('.grid-card', {
        y: 30,
        opacity: 0,
        stagger: 0.08,
        duration: 0.6,
        ease: 'power2.out'
    }, '-=0.2');

    revealTimeline.from('.profile-summary-section', {
        y: 20,
        opacity: 0,
        duration: 0.5,
        ease: 'power2.out'
    }, '-=0.1');
});