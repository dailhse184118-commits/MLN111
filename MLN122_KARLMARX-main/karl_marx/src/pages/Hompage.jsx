import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Vande from "./Vande";
import Nhanxet from "./Nhanxet";
import Introduce from "./Introduce";
import Layout from "../components/Layout";
const Hompage = () => {
    return (
        <div>
            <Layout/>
            {/* <Header /> */}
            <Introduce />
            <Vande />
            {/* <Footer /> */}
        </div>
    );
};

export default Hompage;