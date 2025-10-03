import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function WorldMap() {
    // This component is no longer used on the main dashboard but is kept for potential future use.
    const mapImage = PlaceHolderImages.find(img => img.id === 'world-map');
    
    if (!mapImage) return null;

    return (
        <div className="aspect-[2/1] w-full overflow-hidden rounded-lg border">
            <Image
                src={mapImage.imageUrl}
                alt={mapImage.description}
                width={1200}
                height={600}
                className="w-full h-full object-cover"
                data-ai-hint={mapImage.imageHint}
            />
        </div>
    );
}
