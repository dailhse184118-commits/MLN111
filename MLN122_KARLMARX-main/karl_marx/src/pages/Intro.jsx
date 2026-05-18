// src/pages/Intro.jsx
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ReadySetGo from "../components/ReadySetGo";

const Intro = () => {
    const navigate = useNavigate();

    useEffect(() => {
        const timer = setTimeout(() => {
            navigate("/datvande");
        }, 6500);

        return () => clearTimeout(timer);
    }, [navigate]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#020617]">
            <ReadySetGo />
        </div>
    );
};

export default Intro;
