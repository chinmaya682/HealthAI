export default function GradientBlobs() {
  return (
    <>
      <div
        className="gradient-blob"
        style={{ width: 600, height: 600, background: "rgba(59,130,246,0.08)", top: -200, right: -200 }}
      />
      <div
        className="gradient-blob"
        style={{ width: 400, height: 400, background: "rgba(6,182,212,0.06)", bottom: 100, left: -100 }}
      />
      <div
        className="gradient-blob"
        style={{ width: 300, height: 300, background: "rgba(139,92,246,0.05)", top: "40%", left: "30%" }}
      />
    </>
  );
}
