import { Outlet } from "react-router";
import Footer from "../components/Footer";
import Header from "../components/Header";

export default function PrincipalLayout() {

    
    return (
        <>

            <Header/>
            <Outlet/>
            <Footer/>
        </>
    )
}
