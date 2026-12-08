import { Suspense } from "react";
import DestinationDetails from "@/components/DestinationDetails";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";

interface DestinationPageProps {
  params: Promise<{
    id: string;
    token: string;
  }>;
}

const DestinationDetailsPage = async ({ params }: DestinationPageProps) => {
  const { id } = await params;
  const token = await auth.api.getToken({
    headers: await headers(),
  });

  return <DestinationDetails id={id} token={token?.token} />;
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
