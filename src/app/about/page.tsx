import Navbar from "../components/Navbar";
import Card from "./components/Card";

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main style={{ padding: "20px" }}>
        <h1>About Page</h1>
        <Card title="Komponen 1" description="Ini adalah komponen pertama" />
        <Card title="Komponen 2" description="Ini adalah komponen kedua" />
        <Card title="Komponen 3" description="Ini adalah komponen ketiga" />
      </main>
    </>
  );
}
