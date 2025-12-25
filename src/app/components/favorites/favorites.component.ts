import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { FavoritesService } from '../../services/favorites.service';
import { Photo } from '../../models/photo.model';
import { PhotoCardComponent } from '../../shared/photo-card/photo-card.component';

@Component({
  selector: 'app-favorites',
  standalone: true,
  imports: [CommonModule, PhotoCardComponent, MatIconModule],
  templateUrl: './favorites.component.html',
  styleUrls: ['./favorites.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FavoritesComponent {
  private readonly favoritesService = inject(FavoritesService);
  private readonly router = inject(Router);

  favorites = this.favoritesService.favorites;

  onPhotoClick(photo: Photo): void {
    this.router.navigate(['/photo', photo.id]);
  }
}
