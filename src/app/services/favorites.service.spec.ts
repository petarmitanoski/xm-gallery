import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest'
import { FavoritesService } from './favorites.service';
import { Photo } from '../models/photo.model';

describe('FavoritesService', () => {
  let service: FavoritesService;

  const mockPhoto1: Photo = { id: '1', author: 'Author', thumbnailUrl: 'thumb1', downloadUrl: 'url1' };
  const mockPhoto2: Photo = { id: '2', author: 'Author', thumbnailUrl: 'thumb2', downloadUrl: 'url2' };

  beforeEach(() => {
    const store: Record<string, string> = {};
    vi.spyOn(localStorage, 'getItem').mockImplementation((key: string) => store[key] ?? null);
    vi.spyOn(localStorage, 'setItem').mockImplementation((key: string, value: string) => {
      store[key] = value;
    });

    TestBed.configureTestingModule({});
    service = TestBed.inject(FavoritesService);
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should start with empty favorites if localStorage is empty', () => {
    expect(service.getFavorites()).toEqual([]);
    expect(service.favoriteIds()).toEqual(new Set());
    expect(service.favoritesCount()).toBe(0);
  });

  it('should add a favorite', () => {
    service.addFavorite(mockPhoto1);
    expect(service.getFavorites()).toContain(mockPhoto1);
    expect(service.favoriteIds()).toContain(mockPhoto1.id);
    expect(service.favoritesCount()).toBe(1);
  });

  it('should not add duplicate favorites', () => {
    service.addFavorite(mockPhoto1);
    service.addFavorite(mockPhoto1);
    expect(service.getFavorites().length).toBe(1);
  });

  it('should remove a favorite', () => {
    service.addFavorite(mockPhoto1);
    service.addFavorite(mockPhoto2);

    service.removeFavorite(mockPhoto1.id);
    expect(service.getFavorites()).toEqual([mockPhoto2]);
    expect(service.favoriteIds()).toEqual(new Set([mockPhoto2.id]));
    expect(service.favoritesCount()).toBe(1);
  });

  it('should toggle a favorite: add if not exists', () => {
    service.toggleFavorite(mockPhoto1);
    expect(service.getFavorites()).toContain(mockPhoto1);
  });

  it('should toggle a favorite: remove if exists', () => {
    service.addFavorite(mockPhoto1);
    service.toggleFavorite(mockPhoto1);
    expect(service.getFavorites()).not.toContain(mockPhoto1);
  });

  it('should return a favorite by ID', () => {
    service.addFavorite(mockPhoto1);
    const found = service.getFavoriteById(mockPhoto1.id);
    expect(found).toEqual(mockPhoto1);
    expect(service.getFavoriteById('non-existent')).toBeNull();
  });

  it('should correctly report isFavorite', () => {
    expect(service.isFavorite(mockPhoto1.id)).toBe(false);
    service.addFavorite(mockPhoto1);
    expect(service.isFavorite(mockPhoto1.id)).toBe(true);
  });
});
