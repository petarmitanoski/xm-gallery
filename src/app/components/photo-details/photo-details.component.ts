import { Component, OnInit, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { FavoritesService } from '../../services/favorites.service';
import { Photo } from '../../models/photo.model';

@Component({
  selector: 'app-photo-details',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule, MatCardModule],
  templateUrl: './photo-details.component.html',
  styleUrls: ['./photo-details.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PhotoDetailsComponent implements OnInit {
  private readonly favoritesService = inject(FavoritesService);
  private readonly route = inject(ActivatedRoute);
  private readonly location = inject(Location);

  photo: Photo | null = null;
  isFavorite = signal<boolean>(true);

  ngOnInit(): void {
    const photoId = this.route.snapshot.paramMap.get('id');

    if (photoId) {
      this.photo = this.favoritesService.getFavoriteById(photoId);
    }
  }

  toggleFavorite(): void {
    if (this.photo) {
      this.favoritesService.toggleFavorite(this.photo);
      this.isFavorite.set(!this.isFavorite());
    }
  }

  goBack(): void {
    this.location.back();
  }
}
