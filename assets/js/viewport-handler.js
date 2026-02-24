/**
 * Viewport Resize Handler
 * Fixes layout issues when switching between desktop and mobile views
 */

(function() {
    'use strict';
    
    let resizeTimer;
    let lastWidth = window.innerWidth;
    
    function handleViewportChange() {
        const currentWidth = window.innerWidth;
        const mainContent = document.querySelector('.main-content');
        
        if (!mainContent) return;
        
        // Force reflow by toggling a class
        mainContent.style.display = 'none';
        mainContent.offsetHeight; // Trigger reflow
        mainContent.style.display = '';
        
        // Check if we crossed the mobile breakpoint (767px)
        const wasMobile = lastWidth <= 767;
        const isMobile = currentWidth <= 767;
        
        if (wasMobile !== isMobile) {
            // Crossed breakpoint - force layout recalculation
            document.body.classList.toggle('mobile-view', isMobile);
            document.body.classList.toggle('desktop-view', !isMobile);
            
            // Reset any inline styles that might interfere
            if (isMobile) {
                mainContent.style.marginLeft = '';
                mainContent.style.width = '';
            }
        }
        
        lastWidth = currentWidth;
    }
    
    // Debounced resize handler
    function onResize() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(handleViewportChange, 100);
    }
    
    // Initialize on load
    window.addEventListener('load', function() {
        handleViewportChange();
    });
    
    // Handle resize events
    window.addEventListener('resize', onResize);
    
    // Handle orientation change on mobile devices
    window.addEventListener('orientationchange', function() {
        setTimeout(handleViewportChange, 200);
    });
})();
