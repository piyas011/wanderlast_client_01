import DestinationDetails from "@/components/DestinationDetails";

interface DestinationPageProps {
  params: Promise<{
    id: string;
  }>;
}

const DestinationPage = async ({ params }: DestinationPageProps) => {
  const { id } = await params;

  return <DestinationDetails id={id} />;
};

export default DestinationPage;
