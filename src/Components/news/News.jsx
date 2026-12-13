import "./News.css"
import { useEffect, useState } from "react";
import axios from "axios";
// axios.defaults.baseURL = "https://newsapi.org/v2/";

function News() {
    const [newsApi, setNewsApi] = useState([])

    useEffect(() => {

        const getNewsAPi = async () => {

            try {
                const response = await axios.get("https://newsapi.org/v2/everything?q=dogs&apiKey=77c6de43884c4e079305c80f61bc33bd");
                setNewsApi(response.data.articles);
            } catch (error) {
                console.error('помилка', error)
            }
        }
        getNewsAPi()
    }, [])



    return (
        <div id="news" className="news" >
            <h2>Interacting with our pets</h2>
            <div>
                {/* <ArticleList myApi={newsApi} /> */}
                <ul className="news-container" >
                    {newsApi.map(function (article) {
                        return (
                            <li className="news-container-card" key={article.url}>
                                <img className="img" src={article.urlToImage} alt="" />
                                <p>${article.description}</p>
                            </li>
                        )
                    })}
                </ul>
            </div>
            <button className="news-btn" >See more</button>
        </div>
    );
}
export default News