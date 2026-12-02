const petals = [
  { x: "1.5%", s: 26, d: 24, delay: -9, o: 0.62, drift: 16 },
  { x: "2.4%", s: 18, d: 31, delay: -21, o: 0.5, drift: -14 },
  { x: "3.6%", s: 22, d: 28, delay: -13, o: 0.56, drift: 20 },
  { x: "4%", s: 20, d: 26, delay: -6, o: 0.55, drift: 26 },
  { x: "9%", s: 12, d: 32, delay: -19, o: 0.42, drift: -18 },
  { x: "14%", s: 24, d: 28, delay: -11, o: 0.5, drift: 22 },
  { x: "19%", s: 15, d: 35, delay: -2, o: 0.38, drift: -24 },
  { x: "24%", s: 11, d: 30, delay: -23, o: 0.45, drift: 14 },
  { x: "29%", s: 22, d: 25, delay: -14, o: 0.52, drift: -20 },
  { x: "34%", s: 14, d: 33, delay: -8, o: 0.4, drift: 18 },
  { x: "39%", s: 18, d: 29, delay: -27, o: 0.48, drift: 24 },
  { x: "44%", s: 10, d: 36, delay: -4, o: 0.36, drift: -16 },
  { x: "49%", s: 25, d: 27, delay: -17, o: 0.54, drift: 20 },
  { x: "54%", s: 13, d: 31, delay: -10, o: 0.44, drift: -22 },
  { x: "59%", s: 19, d: 28, delay: -30, o: 0.5, drift: 16 },
  { x: "64%", s: 16, d: 34, delay: -1, o: 0.4, drift: -26 },
  { x: "69%", s: 23, d: 26, delay: -20, o: 0.53, drift: 24 },
  { x: "74%", s: 12, d: 32, delay: -13, o: 0.42, drift: -18 },
  { x: "79%", s: 20, d: 30, delay: -7, o: 0.5, drift: 22 },
  { x: "84%", s: 15, d: 35, delay: -25, o: 0.38, drift: -20 },
  { x: "89%", s: 24, d: 27, delay: -3, o: 0.55, drift: 18 },
  { x: "94%", s: 13, d: 33, delay: -16, o: 0.44, drift: -24 },
  { x: "96.4%", s: 21, d: 29, delay: -12, o: 0.58, drift: 18 },
  { x: "97.5%", s: 27, d: 25, delay: -22, o: 0.64, drift: -16 },
  { x: "98.6%", s: 17, d: 32, delay: -5, o: 0.52, drift: 20 },
  { x: "17%", s: 9, d: 38, delay: -29, o: 0.33, drift: 12 },
  { x: "37%", s: 17, d: 31, delay: -12, o: 0.46, drift: -14 },
  { x: "57%", s: 21, d: 29, delay: -22, o: 0.5, drift: 26 },
  { x: "77%", s: 11, d: 36, delay: -9, o: 0.36, drift: -12 },
  { x: "27%", s: 26, d: 28, delay: -18, o: 0.52, drift: 20 },
  { x: "67%", s: 14, d: 34, delay: -5, o: 0.4, drift: -18 },
  { x: "87%", s: 18, d: 32, delay: -26, o: 0.47, drift: 16 },
];

const softPetals = [
  { x: "12%", s: 84, d: 44, delay: -10, o: 0.16, drift: 30 },
  { x: "46%", s: 110, d: 52, delay: -28, o: 0.14, drift: -36 },
  { x: "78%", s: 92, d: 48, delay: -17, o: 0.15, drift: 28 },
];

export function PetalBackground() {
  return (
    <div aria-hidden className="petal-bg pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="petal-wash" />
      {softPetals.map((p, i) => (
        <span
          key={`soft-${i}`}
          className="petal petal-soft"
          style={
            {
              "--x": p.x,
              "--s": `${p.s}px`,
              "--d": `${p.d}s`,
              "--delay": `${p.delay}s`,
              "--o": p.o,
              "--drift": `${p.drift}px`,
            } as React.CSSProperties
          }
        />
      ))}
      {petals.map((p, i) => (
        <span
          key={i}
          className="petal"
          style={
            {
              "--x": p.x,
              "--s": `${p.s}px`,
              "--d": `${p.d}s`,
              "--delay": `${p.delay}s`,
              "--o": p.o,
              "--drift": `${p.drift}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
