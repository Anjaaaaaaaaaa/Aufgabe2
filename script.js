window.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('canvas');
    const ctx = canvas.getContext('2d');
  
    const radius = 60;
  
    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
  
    window.addEventListener('resize', resize);
    resize();
  
    // Kreis immer in der Mitte
    const circle = {
      x: canvas.width / 2,
      y: canvas.height / 2
    };
  
    const colors = ['red', 'green', 'blue', 'pink', 'yellow'];
    let colorIndex = 0;
  
    // Pointer Event (Klick)
    canvas.addEventListener('pointerdown', (e) => {
      const x = e.clientX;
      const y = e.clientY;
  
      const dist = Math.hypot(x - circle.x, y - circle.y);
  
      if (dist <= radius) {
        colorIndex = (colorIndex + 1) % colors.length;
      }
    });
  
    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
  
      // Kreis neu zentrieren (falls Resize)
      circle.x = canvas.width / 2;
      circle.y = canvas.height / 2;
  
      ctx.fillStyle = colors[colorIndex];
      ctx.beginPath();
      ctx.arc(circle.x, circle.y, radius, 0, Math.PI * 2);
      ctx.fill();
  
      requestAnimationFrame(animate);
    }
  
    animate();
  });