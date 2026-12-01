import { Header } from "@/components/header";
import { Main } from "@/components/main";
import { Main2 } from "@/components/main2";
import { Main3 } from "@/components/main3";

export default function Home() {
  const name = "Orgil";
  return (
    <div className=" min-h-screen bg-[#FDF9F1f2]">
      <Header />
      <Main />
      <Main2 />
      <Main3 />
    </div>
  );
}
