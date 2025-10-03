import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function IndiaMap() {
    const mapImage = PlaceHolderImages.find(img => img.id === 'india-map');
    
    if (!mapImage) return null;

    return (
        <div className="aspect-[4/3] w-full overflow-hidden rounded-lg border">
            <Image
                src={mapImage.imageUrl}
                alt={mapImage.description}
                width={800}
                height={600}
                className="w-full h-full object-cover"
                data-ai-hint={mapImage.imageHint}
            />
        </div>
    );
}
