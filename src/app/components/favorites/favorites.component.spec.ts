import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FavoritesComponent } from './favorites.component';
import { FavoritesService } from '../../services/favorites.service';
import { Router } from '@angular/router';
import { Photo } from '../../models/photo.model';
import { vi } from 'vitest'
import { By } from '@angular/platform-browser';
import { signal } from '@angular/core';

describe('FavoritesComponent', () => {
  let component: FavoritesComponent;
  let fixture: ComponentFixture<FavoritesComponent>;

  let favoritesServiceMock: Partial<FavoritesService>;
  let routerMock: Partial<Router>;

  const mockFavorites: Photo[] = [
    { id: '1', author: 'Author', thumbnailUrl: 'https://example.com/thumb1.jpg', downloadUrl: 'https://example.com/photo1.jpg' },
    { id: '2', author: 'Author', thumbnailUrl: 'https://example.com/thumb2.jpg', downloadUrl: 'https://example.com/photo2.jpg' }
  ];

  beforeEach(async () => {
    favoritesServiceMock = {
      favorites: signal(mockFavorites)
    };

    routerMock = {
      navigate: vi.fn()
    };

    await TestBed.configureTestingModule({
      imports: [FavoritesComponent],
      providers: [
        { provide: FavoritesService, useValue: favoritesServiceMock },
        { provide: Router, useValue: routerMock }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(FavoritesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render favorites when available', () => {
    fixture.detectChanges();
    const favoriteElements = fixture.debugElement.queryAll(By.css('app-photo-card'));
    expect(favoriteElements.length).toBe(mockFavorites.length);
  });

  it('should navigate to photo details when photo clicked', () => {
    const firstPhoto = mockFavorites[0];
    const photoCard = fixture.debugElement.query(By.css('app-photo-card'));
    
    photoCard.triggerEventHandler('click', null);
    expect(routerMock.navigate).toHaveBeenCalledWith(['/photo', firstPhoto.id]);

    photoCard.triggerEventHandler('keydown.enter', null);
    expect(routerMock.navigate).toHaveBeenCalledWith(['/photo', firstPhoto.id]);
  });
});
