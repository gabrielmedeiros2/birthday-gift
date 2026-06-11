document.addEventListener('DOMContentLoaded', () => {
    const giftBox = document.getElementById('gift-box');
    const clickText = document.getElementById('click-text');
    const giftSection = document.getElementById('gift-section');
    const ticketSection = document.getElementById('ticket-section');

    // Add a click listener to the gift image
giftBox.addEventListener('click', () => {
        // Prevent clicking again while animating
        giftBox.style.pointerEvents = 'none';

        // 1. Stop shaking immediately
        giftBox.classList.add('stop-shake'); 
        
        // 2. Start the animation and fade-out
        
        // a. Fade out the "click to open" text immediately
        clickText.classList.add('fade-out');

        // b. Change the image source to the opened gift
        giftBox.src = 'presente_aberto.png'; 
        
        // c. **Trigger the sparkle effect immediately after image change**
        giftBox.classList.add('sparkle');
        
        // d. Apply the opening animation to the gift box
        giftBox.classList.add('gift-open-animation');

        // 3. Wait for the animation/fade-out to finish (1 second)
        setTimeout(() => {
            // e. Hide the entire gift section
            giftSection.style.display = 'none';

            // f. Reveal the ticket section
            ticketSection.classList.remove('hidden');

            // g. Trigger the fade-in effect for the ticket
            setTimeout(() => {
                ticketSection.style.opacity = '1';
            }, 50); 
            
        }, 1000); // 1000ms (1 second) matches the CSS animation duration
    });
});