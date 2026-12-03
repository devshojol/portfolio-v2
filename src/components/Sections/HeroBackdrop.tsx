/**
 * Painted stand-in for the WebGL hero, used on phones, tablets and for
 * reduced-motion visitors. Same palette and focal point as the 3D core, but
 * it is pure CSS — no shaders, no render loop, no main-thread cost.
 */
const HeroBackdrop = () => {
  return (
    <div className="bg-void absolute inset-0">
      <div className="absolute inset-0 bg-[radial-gradient(58%_44%_at_62%_32%,#0b3a4f5c_0%,#08243a2e_46%,transparent_72%)]" />
      <div className="bg-accent/10 absolute top-[32%] left-[62%] h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl" />
    </div>
  );
};

export default HeroBackdrop;
