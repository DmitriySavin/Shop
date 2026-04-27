import s from "./Hero.module.css";

const Hero = () => {
  return (
    <section className={s.Hero}>
      <p className={s.post}>Posted on <span className={s.postSpan}>startup</span></p>
      <h2 className={s.title}>
        Step-by-step guide to choosing great font pairs
      </h2>
      <p className={s.data}>By <span className={s.dataName}>James West</span> | May 23, 2022</p>
      <p className={s.desc}>
        Duis aute irure dolor in reprehenderit in voluptate velit esse cillum
        dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non
        proident.
      </p>
      <button type="button" className={s.btn}>
        Read More
      </button>
    </section>
  );
};

export default Hero;
