import { GridItem } from "@/components/GridItem/GridItem";
import styles from "./PhotosGalleryItem.module.css";
import type { Photo } from "@/types/photo";

type PhotosGalleryItemProps = {
    photo: Photo;
    onSelect: (photo: Photo) => void;
};

export function PhotosGalleryItem({ photo, onSelect }: PhotosGalleryItemProps) {
    return (
        <GridItem>
            <div
                className={styles.thumb}
                style={{
                    backgroundColor: photo.avg_color,
                    borderColor: photo.avg_color,
                }}
            >
                <img src={photo.src.large} alt={photo.alt} onClick={() => onSelect(photo)} />
            </div>
        </GridItem>
    );
}
