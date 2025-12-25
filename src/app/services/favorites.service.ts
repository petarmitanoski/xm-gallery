import { Injectable, signal, computed, effect } from '@angular/core';
import { Photo } from '../models/photo.model';

@Injectable({
  providedIn: 'root'
})
export class FavoritesService {
  private readonly STORAGE_KEY = 'photo-favorites';
  private readonly _favorites = signal<Photo[]>(this.loadFromStorage());

  readonly favorites = this._favorites.asReadonly();
  readonly favoriteIds = computed(() => new Set(this.favorites().map(p => p.id)));
  readonly favoritesCount = computed(() => this.favoriteIds().size);

  constructor() {
    effect(() => {
      this.saveToStorage(this._favorites());
    });
  }

  getFavorites(): Photo[] {
    return this._favorites();
  }

  getFavoriteById(photoId: string): Photo | null {
    return this._favorites().find(photo => photo.id === photoId) ?? null;
  }

  isFavorite(photoId: string): boolean {
    return this._favorites().some(photo => photo.id === photoId);
  }

  addFavorite(photo: Photo): void {
    this._favorites.update(favorites =>
      favorites.some(f => f.id === photo.id)
        ? favorites
        : [...favorites, photo]
    );
  }

  removeFavorite(photoId: string): void {
    this._favorites.update(favorites =>
      favorites.filter(photo => photo.id !== photoId)
    );
  }

  toggleFavorite(photo: Photo): void {
    this.isFavorite(photo.id)
      ? this.removeFavorite(photo.id)
      : this.addFavorite(photo);
  }

  private loadFromStorage(): Photo[] {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      return stored ? (JSON.parse(stored) as Photo[]) : [];
    } catch (error) {
      console.error('Error loading favorites from storage:', error);
      return [];
    }
  }

  private saveToStorage(favorites: Photo[]): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(favorites));
    } catch (error) {
      console.error('Error saving favorites to storage:', error);
    }
  }
}
