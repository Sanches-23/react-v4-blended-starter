import { Grid } from "@/components/Grid/Grid";
import { PhotosGalleryItem } from "@/components/PhotosGalleryItem/PhotosGalleryItem";
import type { Photo } from "@/types/photo";

type PhotosGalleryProps = {
    photos: Photo[];
    onSelect: (photo: Photo) => void;
};

export function PhotosGallery({ photos, onSelect }: PhotosGalleryProps) {
    return (
        <Grid>
            {photos.map(photo => (
                <PhotosGalleryItem photo={photo} key={photo.id} onSelect={onSelect} />
            ))}
        </Grid>
    );
}
