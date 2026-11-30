import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import SearchBar from "./SearchBar";


export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col 0verflow-x-hidden bg-white ">
      <Header />
      <SearchBar/>
      <main className="flex-1 w-full ">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}