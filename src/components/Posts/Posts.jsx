import s from " ./Posts.module.css";
import white from "../../assets/White.png";

const Posts = () => {
  return (
    <section className={s.posts}>
      <div className={s.featuredPost}>
        <h2 className={s.featuredTitle}>Featured Post</h2>
        <img src={white} alt="#" className={s.img} />
        <p className="data">By John Doe l May 23, 2022</p>
        <h2 className="secTitle">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor.
        </h2>
        <p className="secDesc">
          Duis aute irure dolor in reprehenderit in voluptate velit esse cillum
          dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non
          proident.
        </p>
        <button type="button" className={s.btn}>
          Read more
        </button>
      </div>

      <div className={s.allPosts}>
        <ul className={s.postsList}>
          <li className={s.listItem}>
            <p>By John Deo l Aug 23, 2021 </p>
            <p>8 Figma design systems that you can download for free today.</p>
          </li>
          <li className={s.listItem}>
            <p>By John Deo l Aug 23, 2021 </p>
            <p>8 Figma design systems that you can download for free today.</p>
          </li>
          <li className={s.listItem}>
            <p>By John Deo l Aug 23, 2021 </p>
            <p>8 Figma design systems that you can download for free today.</p>
          </li>
          <li className={s.listItem}>
            <p>By John Deo l Aug 23, 2021 </p>
            <p>8 Figma design systems that you can download for free today.</p>
          </li>
        </ul>
      </div>
    </section>
  );
};

export default Posts;
