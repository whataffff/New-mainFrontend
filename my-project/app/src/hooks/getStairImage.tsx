import type { Stair } from "@/lib/stairs";


 export const getStairImageSrc = < T extends Stair> ({image}: T): string | null => {
  if (!image) return null;
  if (Array.isArray(image)) return image.length > 0 ? image[0] : null;
  return image;
}


 export const getImages = ({image}: Stair): string[] => {
  if (Array.isArray(image)) return image as string[];
  if (image) return [image as string];
  return [];
};




