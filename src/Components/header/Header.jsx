import "./Header.css"
import { IoSearchCircleSharp } from "react-icons/io5";
import axios from "axios";
import { useState } from "react";
axios.defaults.baseURL = "https://api.openweathermap.org/data/2.5";

export default function Header({ onSearch }) {
    const [inputValue, setInputalue] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()
        if (inputValue.trim()) {
            onSearch(inputValue)
        }
    }


return (
    <header className="header">
        <form onSubmit={handleSubmit}>
            <h1 className="header-title">Weather dashboard</h1>
            <div className="header-container">
                <h3 className="header-container-description">Create your personal list of favorite cities and always be aware of the weather.</h3>
                <span className="header-container-line"></span>
                <h3 className="header-container-date">October 2023 Friday, 13th</h3>
            </div>
            <input
                value={inputValue}
                type="text"
                onChange={(e) => setInputalue(e.target.value)}
                placeholder="Search location..."
                className="header-form-enter"
            />
            <button type="submit" className="header-form-search"><IoSearchCircleSharp className="icon" /></button>
        </form>
    </header>
);
}