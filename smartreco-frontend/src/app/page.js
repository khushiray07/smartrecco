import HeaderText from "@/components/HeaderText"
import InputForm from "@/components/InputForm"
import Navbar from "@/components/Navbar";
import MainContentSection from "@/components/MainContentSection"
import ProtectedRoute from "@/components/ProtectedRoute"


export default function Home() {
  return (
    <ProtectedRoute>
      <section className="min-h-screen bg-gradient flex">
        <section className="flex flex-col items-center max-w-[1200px] mx-auto flex-1">
          <Navbar />
          <HeaderText />
          <MainContentSection />
        </section>
      </section>
    </ProtectedRoute>
  );
}