import { PageParams } from '@/app/lib/types';

export default async function AccommodationPage({ params }: PageParams) {
  const { locale } = await params;

  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-4">Accommodations</h1>
      <p>Welcome to our accommodations page. Please select a room type to view details.</p>
    </div>
  );
}
