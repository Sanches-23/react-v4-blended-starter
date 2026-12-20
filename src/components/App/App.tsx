import { Container } from "@/components/Container/Container";
import { Form } from "@/components/Form/Form";
import { Section } from "@/components/Section/Section";
import { toast, Toaster } from "sonner";
import { getPhotos } from "@/services/photos.ts";
import { useState } from "react";
import type { Photo } from "@/types/photo.ts";
import { PhotosGallery } from "../PhotosGallery/PhotosGallery";
import { Loader } from "../Loader/Loader";
import { Text } from "../Text/Text";
import { Modal } from "../Modal/Modal";

export function App() {
    const [photos, setPhotos] = useState<Photo[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isError, setIsError] = useState(false);

    const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

    const handlerOnSubmit = async (search: string) => {
        setPhotos([]);
        setIsLoading(true);
        setIsError(false);
        try {
            const data = await getPhotos(search);
            if (data.length === 0) {
                toast.error("No photos found for your request.");
            }
            setPhotos(data);
        } catch {
            setIsError(true);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Section>
            <Container>
                <Form onSubmit={handlerOnSubmit} />
                {photos.length > 0 && <PhotosGallery photos={photos} onSelect={setSelectedPhoto} />}
                {isLoading && <Loader />}
                {isError && <Text>Something went wrong... Try again.</Text>}
                {selectedPhoto && (
                    <Modal onClose={() => setSelectedPhoto(null)}>
                        <div
                            style={{
                                backgroundColor: selectedPhoto.avg_color,
                                borderColor: selectedPhoto.avg_color,
                            }}
                        >
                            <img src={selectedPhoto.src.large} alt={selectedPhoto.alt} />
                        </div>
                    </Modal>
                )}
            </Container>
            <Toaster />
        </Section>
    );
}
