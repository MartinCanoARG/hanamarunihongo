const petals = [
  { left: "8%", delay: "0s", duration: "18s" },
  { left: "18%", delay: "2s", duration: "22s" },
  { left: "32%", delay: "6s", duration: "19s" },
  { left: "46%", delay: "1.5s", duration: "24s" },
  { left: "58%", delay: "4s", duration: "20s" },
  { left: "72%", delay: "7s", duration: "21s" },
  { left: "84%", delay: "3s", duration: "23s" },
];

export function PetalsLayer() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {petals.map((petal, index) => (
        <span
          key={index}
          className={`floating-petal absolute top-[-10%] h-3 w-3 rounded-[100%_0_100%_100%] bg-[linear-gradient(180deg,rgba(244,198,205,0.82),rgba(232,171,183,0.78))] sm:h-3.5 sm:w-3.5 ${index > 3 ? "hidden sm:block" : ""}`}
          style={{
            left: petal.left,
            animationDelay: petal.delay,
            animationDuration: petal.duration,
          }}
        />
      ))}
    </div>
  );
}
