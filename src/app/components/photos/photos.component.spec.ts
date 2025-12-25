import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PhotosComponent } from './photos.component';
import { PhotoService } from '../../services/photo.service';
import { FavoritesService } from '../../services/favorites.service';
import { Photo } from '../../models/photo.model';
import { By } from '@angular/platform-browser';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { vi } from 'vitest'
import { PhotoCardComponent } from '../../shared/photo-card/photo-card.component';
import { InfiniteScrollDirective } from '../../directives/infinite-scroll.directive';

describe('PhotosComponent', () => {
  let fixture: ComponentFixture<PhotosComponent>;
  let component: PhotosComponent;
  let photoServiceMock: Partial<PhotoService>;
  let favoritesServiceMock: Partial<FavoritesService>;

  const mockPhotos: Photo[] = [
    { id: '1', author: 'Author 1', thumbnailUrl: 'url1', downloadUrl: 'thumb1' },
    { id: '2', author: 'Author 2', thumbnailUrl: 'url2', downloadUrl: 'thumb2' }
  ];

  beforeEach(async () => {
    photoServiceMock = {
      photos: signal(mockPhotos),
      loading: signal(false),
      loadMorePhotos: vi.fn()
    };

    favoritesServiceMock = {
      favoriteIds: signal(new Set(['2'])),
      toggleFavorite: vi.fn()
    };

    await TestBed.configureTestingModule({
      imports: [PhotosComponent, MatProgressSpinnerModule, PhotoCardComponent, InfiniteScrollDirective],
      providers: [
        { provide: PhotoService, useValue: photoServiceMock },
        { provide: FavoritesService, useValue: favoritesServiceMock }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(PhotosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call loadMorePhotos on init', () => {
    expect(photoServiceMock.loadMorePhotos).toHaveBeenCalled();
  });

  it('should render photo cards for each photo', () => {
    const cards = fixture.debugElement.queryAll(By.css('app-photo-card'));
    expect(cards.length).toBe(mockPhotos.length);
  });

  it('should call toggleFavorite when photo card is clicked', () => {
    const firstCard = fixture.debugElement.query(By.directive(PhotoCardComponent));
    firstCard.triggerEventHandler('click', null);

    expect(favoritesServiceMock.toggleFavorite).toHaveBeenCalledWith(mockPhotos[0]);
  });

  it('should show loading spinner when loading signal is true', () => {
    photoServiceMock.loading?.set(true);
    fixture.detectChanges();

    const spinner = fixture.debugElement.query(By.css('mat-spinner'));
    expect(spinner).toBeTruthy();
    const loadingText = fixture.debugElement.query(By.css('.photos-container__loading-text'));
    expect(loadingText.nativeElement.textContent).toContain('Loading more photos...');
  });

  it('should trigger loadMore on sentinel intersect', () => {
    const sentinel = fixture.debugElement.query(By.css('.sentinel'));
    sentinel.triggerEventHandler('intersect', null);
    expect(photoServiceMock.loadMorePhotos).toHaveBeenCalledTimes(2);
  });
});
