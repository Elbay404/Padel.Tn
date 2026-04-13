import confetti from 'canvas-confetti'

export function fireBookingConfetti() {
  const colors = ['#0066ff', '#00c8ff', '#eff8ff']
  confetti({
    particleCount: 120,
    spread: 80,
    origin: { y: 0.65 },
    colors,
    ticks: 200,
    gravity: 0.9,
  })
}

export function fireOrangeConfetti() {
  confetti({
    particleCount: 100,
    spread: 75,
    origin: { y: 0.6 },
    colors: ['#ff6b00', '#ffb347', '#ffffff'],
    ticks: 200,
  })
}
