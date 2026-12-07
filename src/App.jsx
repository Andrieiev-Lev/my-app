import Nav from './Components/nav/Nav';
import Cards from './Components/cards/Cards';
import News from './Components/news/News';
import Slider from './Components/slider/Slider';
import Footer from './Components/footer/Footer';
import Header from './Components/header/Header';
import More from './Components/more/More';
import Chart from './Components/chart/Chart';
import Forecast from './Components/forecast/Forecast';
import { useState } from 'react';

export default function App() {

const [countryData, setCountyData] = useState([])

const handleSearch = async (city) => {
    try{
const response = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=f48ebf03930a412b390e24ed4d69d4b9&units=metric`
);        const data = await response.json()
        setCountyData([data])
    }   catch (error) {
        console.error('ерор', error)
    }
}

    return(
        <div>
               <Nav/>
               <Header onSearch={handleSearch} />
               <Cards data={countryData} />
               <More data={countryData} />
               <Chart data={countryData} />
               <Forecast data={countryData} />
               <News/>
               <Slider/>
               <Footer/>
        </div>
    )
}
