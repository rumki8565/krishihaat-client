import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { NotFoundContent } from "@/components/shared/not-found-content";

export default function NotFound(): React.JSX.Element {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <div className="flex-1">
        <NotFoundContent />
      </div>
      <Footer />
    </div>
  );
}
