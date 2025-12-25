import { Component, OnInit, HostListener, ChangeDetectionStrategy, inject, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { PhotoService } from '../../services/photo.service';
import { FavoritesService } from '../../services/favorites.service';
import { Photo } from '../../models/photo.model';
import { PhotoCardComponent } from '../../shared/photo-card/photo-card.component';
import { InfiniteScrollDirective } from '../../directives/infinite-scroll.directive';

@Component({
  selector: 'app-photos',
  standalone: true,
  imports: [CommonModule, PhotoCardComponent, MatProgressSpinnerModule, InfiniteScrollDirective],
  templateUrl: './photos.component.html',
  styleUrls: ['./photos.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PhotosComponent implements OnInit {
  private readonly favoritesService = inject(FavoritesService);
  private readonly photoService = inject(PhotoService);

  readonly loading = this.photoService.loading;
  readonly photos = this.photoService.photos;

  ngOnInit(): void {
    this.photoService.loadMorePhotos();
  }

  loadMore() {
    this.photoService.loadMorePhotos();
  }

  isFavorite(photoId: string): boolean {
    return this.favoritesService.favoriteIds().has(photoId);
  }

  onFavoriteClick(photo: Photo): void {
    this.favoritesService.toggleFavorite(photo);
  }
}
