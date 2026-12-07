import { Suspense } from "react";
import DestinationDetails from "@/components/DestinationDetails";

interface DestinationPageProps {
  params: Promise<{
    id: string;
  }>;
}

const DestinationDetailsPage = async ({ params }: DestinationPageProps) => {
  const { id } = await params;

  return <DestinationDetails id={id} />;
};

const DestinationPage = ({ params }: DestinationPageProps) => {
  return (
    <Suspense
      fallback={
        <div className="mx-auto min-h-screen max-w-7xl px-5 py-12 sm:px-8">
          <p role="status" className="text-sm text-gray-500">
            Loading destination...
          </p>
        </div>
      }
    >
      <DestinationDetailsPage params={params} />
    </Suspense>
  );
};

export default DestinationPage;
