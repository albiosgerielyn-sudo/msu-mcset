/**
 * MSU-MCEST Landing Page JavaScript
 */

document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    console.log('🚀 MSU-MCEST Landing Page Loaded');

    // ===== ACTIVE NAVIGATION HIGHLIGHT =====
    const navLinks = document.querySelectorAll('.nav-menu a');
    const sections = document.querySelectorAll('section');
    
    window.addEventListener('scroll', () => {
        let current = '';
        const scrollPosition = window.scrollY + 100; // Offset for header
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionBottom = sectionTop + section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                current = section.getAttribute('id') || '';
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href').replace('#', '');
            if (href === current) {
                link.classList.add('active');
            }
        });
    });

    // ===== DEPARTMENT CARDS =====
    const deptCards = document.querySelectorAll('.dept-card');
    
    deptCards.forEach(card => {
        // Make entire card clickable
        card.addEventListener('click', function(e) {
            // Don't trigger if clicking on the link inside
            if (e.target.closest('.card-link')) {
                return;
            }
            
            const link = this.querySelector('.card-link');
            if (link) {
                window.open(link.getAttribute('href'), '_blank', 'noopener,noreferrer');
            }
        });

        // Keyboard accessibility
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                const link = card.querySelector('.card-link');
                if (link) {
                    window.open(link.getAttribute('href'), '_blank', 'noopener,noreferrer');
                }
            }
        });
    });

    // ===== LOGO FALLBACK HANDLING =====
    const deptCards_fallback = document.querySelectorAll('.dept-card');
    
    deptCards_fallback.forEach(card => {
        const img = card.querySelector('.dept-logo');
        
        if (img) {
            img.addEventListener('error', function() {
                card.classList.add('fallback');
                console.log(`Logo failed to load for ${card.querySelector('h3')?.textContent}`);
            });
            
            // Check if already failed
            if (img.complete && img.naturalHeight === 0) {
                card.classList.add('fallback');
            }
        }
    });

    // ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // ===== FOOTER YEAR UPDATE =====
    const footerYear = document.querySelector('.footer-bottom p');
    if (footerYear) {
        const currentYear = new Date().getFullYear();
        footerYear.innerHTML = footerYear.innerHTML.replace('2024', currentYear);
    }

    // ===== HERO BACKGROUND IMAGE CHECK =====
    const heroBg = document.querySelector('.hero-background');
    if (heroBg) {
        const bgImage = new Image();
        const bgUrl = heroBg.style.backgroundImage.slice(5, -2);
        bgImage.src = bgUrl;
        bgImage.onload = () => console.log('✅ Hero background loaded');
        bgImage.onerror = () => console.warn('⚠️ Hero background image not found');
    }

    console.log('📊 Found ' + deptCards.length + ' academic departments');
});