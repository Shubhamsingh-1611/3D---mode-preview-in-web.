import RingViewer from "@/components/RingViewer";

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-10">
      
      <div className="w-[400px] h-[400px] bg-white rounded-2xl shadow-xl overflow-hidden">
        <RingViewer />
      </div>

    </div>
  );
}