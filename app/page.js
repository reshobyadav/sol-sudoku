import Image from "next/image";
import Navbar from "@/components/Navbar";
import Grid from "@/components/Grid";
import About from "@/components/About";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />
      <main className="flex flex-col items-center min-h-screen py-10 text-blue-900">
        <h1 className="text-5xl font-bold">Welcome to Sudoku Solver</h1>
        <p className="mt-4 text-xl">Your one-stop solution for solving Sudoku puzzles.</p>
        <Grid />
      </main>
      <About />
      <Footer />
    </div>
  );
}
