import React, { useEffect, useRef } from 'react';

const ParticleWave = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');

        // Configuration
        const particles = [];
        const numParticles = 150;
        let animationFrameId;

        // Interaction state
        let mouse = { x: null, y: null, radius: 150 };

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            initParticles();
        };

        class Particle {
            constructor(x, y) {
                this.x = x;
                this.y = y;
                this.baseX = x;
                this.baseY = y;
                this.size = Math.random() * 0.8 + 0.3; // Significantly reduced particle size
                // Base minimal orbital movement
                this.angle = Math.random() * Math.PI * 2;
                this.velocity = Math.random() * 0.5 + 0.1;
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.closePath();
                // Subtly cyan-glowing particle
                ctx.fillStyle = 'rgba(94, 234, 212, 0.6)';
                ctx.fill();
            }

            update() {
                // Interactive mouse scattering
                let dx = mouse.x - this.x;
                let dy = mouse.y - this.y;
                let distance = Math.sqrt(dx * dx + dy * dy);

                let forceDirectionX = dx / distance;
                let forceDirectionY = dy / distance;

                // Max distance, past that the force is 0
                let maxDistance = mouse.radius;
                let force = (maxDistance - distance) / maxDistance;

                // If we went below zero, set to zero.
                if (force < 0) force = 0;

                let directionX = (forceDirectionX * force * 5); // Repelling velocity multiplier
                let directionY = (forceDirectionY * force * 5);

                if (distance < mouse.radius) {
                    this.x -= directionX;
                    this.y -= directionY;
                } else {
                    // Return to base position with some floating wave action
                    this.angle += this.velocity * 0.05;
                    let targetX = this.baseX + Math.cos(this.angle) * 15;
                    let targetY = this.baseY + Math.sin(this.angle) * 15;

                    if (this.x !== targetX) {
                        let dx = this.x - targetX;
                        this.x -= dx / 20; // easing
                    }
                    if (this.y !== targetY) {
                        let dy = this.y - targetY;
                        this.y -= dy / 20;
                    }
                }
                this.draw();
            }
        }

        const initParticles = () => {
            particles.length = 0;
            const spreadX = canvas.width * 1.2;
            const spreadY = canvas.height * 1.2;

            for (let i = 0; i < 400; i++) {
                let x = Math.random() * spreadX - (canvas.width * 0.1);
                let y = Math.random() * spreadY - (canvas.height * 0.1);
                particles.push(new Particle(x, y));
            }
        };

        const animate = () => {
            if (!isVisible) return; // Prevent loop
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (let i = 0; i < particles.length; i++) {
                particles[i].update();
                particles[i].draw();
            }
            // Lines removed for extreme performance and wave purity
            animationFrameId = requestAnimationFrame(animate);
        };

        let isVisible = true;
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                if (!isVisible) {
                    isVisible = true;
                    animate(); // Resume
                }
            } else {
                isVisible = false;
                cancelAnimationFrame(animationFrameId); // Pause
            }
        });

        observer.observe(canvas);
        window.addEventListener('resize', resize);

        // Setup mouse move tracking within the window
        const handleMouseMove = (event) => {
            const rect = canvas.getBoundingClientRect();
            mouse.x = event.clientX - rect.left;
            mouse.y = event.clientY - rect.top;
        };

        const handleMouseLeave = () => {
            mouse.x = null;
            mouse.y = null;
        };

        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseout', handleMouseLeave);

        resize();
        animate(); // Start the animation loop

        return () => {
            window.removeEventListener('resize', resize);
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseout', handleMouseLeave);
            cancelAnimationFrame(animationFrameId);
            observer.disconnect();
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                pointerEvents: 'none', // Let clicks pass through to elements
                zIndex: 0,
            }}
        />
    );
};

export default ParticleWave;
