import { inject, Injectable, signal } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map, takeUntil } from 'rxjs';
import { Photo, PicsumPhoto } from '../models/photo.model';

@Injectable({
  providedIn: 'root'
})
export class PhotoService {
  private readonly httpClient = inject(HttpClient);

  private readonly baseUrl = 'https://picsum.photos/v2/list';
  private readonly thumbnailWidth = 400;
  private readonly thumbnailHeight = 400;

  loading = signal<boolean>(false);
  page = signal<number>(1);
  photos = signal<Photo[]>([]);

  loadPhotos(page: number = 1, limit: number = 30): Observable<Photo[]> {
    const params = new HttpParams()
      .set('page', page)
      .set('limit', limit);

    return this.httpClient.get<PicsumPhoto[]>(this.baseUrl, { params }).pipe(map(images =>
        images.map(image => ({
          id: image.id,
          author: image.author,
          thumbnailUrl: `https://picsum.photos/id/${image.id}/${this.thumbnailWidth}/${this.thumbnailHeight}`,
          downloadUrl: image.download_url
        }))
      ));
  }
  
  loadMorePhotos(): void {
    if (this.loading()) return;

     this.loading.set(true);

     this.loadPhotos(this.page())
      .subscribe({
        next: (newPhotos) => {
          this.photos.set([...this.photos(), ...newPhotos]);
          this.loading.set(false);
          this.page.update(value => value + 1);
        },
        error: (error) => {
          console.error('Error loading photos:', error);
          this.loading.set(false);
        }
      });
  }
}
