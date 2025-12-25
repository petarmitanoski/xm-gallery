export interface PicsumPhoto {
  id: string;
  author: string;
  width: number;
  height: number;
  url: string;
  download_url: string;
}

export interface Photo {
  id: string;
  author: string;
  thumbnailUrl: string;
  downloadUrl: string;
}
