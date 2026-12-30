import { useState, useCallback, useEffect } from "react";
const API_KEY = "766ae77f-ff70-4452-801f-ce4e62c13bf2";
import css from "./NewsSection.module.css";

function NewsSection() {

  const [page, setPage] = useState(1);
  const [images, setImages] = useState([]);
  const [error, setError] = useState(null);

//   const [loadMore, setLoadMore] = useState(false)

  const newsLoad = useCallback(async () => {

    setPage(1)
    setImages([])
    setError(null);

    try {
      const params = new URLSearchParams({
        q: "pets",
        "show-fields": "thumbnail,trailText",
        "page-size": "4",
        "order-by": "newest",
        "api-key": API_KEY,
        page: page,
      });

      const response = await fetch(
        `https://content.guardianapis.com/search?${params}`,
      );

      const data = await response
        .json()
        .then((res) => res.response)
        .then((res) => res.results);

        setImages(data);
    

      console.log(data);
    } catch (error) {
      setError(error);
    }; 
  }, []);

//

useEffect(() => {
    newsLoad()
}, [newsLoad])

const handleLoadMore =  useCallback(async () => {

    setError(null);

    try {
      const params = new URLSearchParams({
        q: "pets",
        "show-fields": "thumbnail,trailText",
        "page-size": "4",
        "api-key": API_KEY,
        page: page + 1,
      });

      const response = await fetch(
        `https://content.guardianapis.com/search?${params}`,
      );

      const data = await response
        .json()
        .then((res) => res.response)
        .then((res) => res.results);

        setImages((prev) => [...prev, ...data]);
    

      console.log(data);
    } catch (error) {
      setError(error);
    }; 

    setPage(page + 1)
  }, [page]);


  return (
    <div className={css.div}>
      <p className={css.p}>Interacting with our pets</p>
      
      <ul className={css.ul}>
        {images.map(({ id, fields, webTitle, webUrl }) => {
          return (
            <a href={webUrl} className={css.li} key={id}>
              <img src={fields.thumbnail} alt="e" />
              <h2>{webTitle.length > 60 ? webTitle.slice(0, 60) + "..." : webTitle}</h2>
            </a>
          );
        })}
      </ul>
      <button onClick={handleLoadMore}>See more</button>
    </div>
  );
}

export default NewsSection;