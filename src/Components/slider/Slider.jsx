
import { useEffect, useState } from "react";
import ImageSlider from "./ImageSlider";
import axios from "axios";

function Slider() {
    const [api, setApi] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const getApi = async () => {
            try {
                const response = await axios.get(
                    "https://pixabay.com/api/",
                    {
                        params: {
                            key: "54652655-f0ef07fbcfc78ea73d9118d92",
                            q: "nature",
                            image_type: "photo",
                            per_page: 30
                        }
                    }
                );

                setApi(response.data.hits);

            } catch (error) {
                console.error("Ошибка API:", error);
            } finally {
                setLoading(false);
            }
        };

        getApi();
    }, []);

    if (loading) return <h2>Loading images...</h2>;

    return (
        <div>
            <ImageSlider images={api} />
        </div>
    );
}

export default Slider;
