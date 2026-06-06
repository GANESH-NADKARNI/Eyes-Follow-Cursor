document.addEventListener('mousemove', (event) => {
    const eyes = document.querySelectorAll('.eye');

    eyes.forEach((eye) => {
        const eyeball = eye.querySelector('.eyeball');

        const eyeRect = eye.getBoundingClientRect();
        const eyeCenterX = eyeRect.left + eyeRect.width / 2;
        const eyeCenterY = eyeRect.top + eyeRect.height / 2;

        const angle = Math.atan2(event.clientY - eyeCenterY, event.clientX - eyeCenterX);

        const eyeballDistance = 50; // Distance the eyeball can move within the eye
        const eyeballX = eyeballDistance * Math.cos(angle);
        const eyeballY = eyeballDistance * Math.sin(angle);

        eyeball.style.transform = `translate(${eyeballX}px, ${eyeballY}px)`;
    });
});