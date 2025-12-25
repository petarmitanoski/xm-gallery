import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PhotoDetailsComponent } from './photo-details.component';
import { FavoritesService } from '../../services/favorites.service';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { Location } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { By } from '@angular/platform-browser';
import { vi } from 'vitest'
import { Photo } from '../../models/photo.model';

describe('PhotoDetailsComponent', () => {
  let component: PhotoDetailsComponent;
  let fixture: ComponentFixture<PhotoDetailsComponent>;

  let favoritesServiceMock: Partial<FavoritesService>;
  let locationMock: Partial<Location>;
  let routeMock: Partial<ActivatedRoute>;

  const mockPhoto: Photo = {
    id: '1',
    author: 'Author',
    downloadUrl: 'https://example.com/photo1.jpg',
    thumbnailUrl: 'https://example.com/thumb1.jpg'
  };

  beforeEach(async () => {
    favoritesServiceMock = {
      getFavoriteById: (id: string) => id === '1' ? mockPhoto : null,
      toggleFavorite: vi.fn()
    };

    locationMock = {
      back: vi.fn()
    };

    await TestBed.configureTestingModule({
      imports: [PhotoDetailsComponent, MatButtonModule, MatIconModule, MatCardModule],
      providers: [
        { provide: FavoritesService, useValue: favoritesServiceMock },
        { provide: Location, useValue: locationMock },
        { provide: ActivatedRoute, useValue: {
            snapshot: {
              paramMap: convertToParamMap({
                id: '1'
              })
            }
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(PhotoDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should set photo on ngOnInit if photoId exists', () => {
    expect(component.photo).toEqual(mockPhoto);
  });

  it('should have isFavorite true initially', () => {
    expect(component.isFavorite()).toBe(true);
  });

  it('should call toggleFavorite and toggle isFavorite', () => {
    const initialValue = component.isFavorite();
    component.toggleFavorite();
    expect(favoritesServiceMock.toggleFavorite).toHaveBeenCalledWith(mockPhoto);
    expect(component.isFavorite()).toBe(!initialValue);
  });

  it('should call location.back() when goBack() is called', () => {
    component.goBack();
    expect(locationMock.back).toHaveBeenCalled();
  });

  it('should render photo details if photo exists', () => {
    fixture.detectChanges();
    const img = fixture.debugElement.query(By.css('.photo-details__card-img'));
    expect(img).toBeTruthy();
    expect(img.nativeElement.src).toContain(mockPhoto.downloadUrl);
  });

  it('should update favorite button text and color based on isFavorite', () => {
    const button = fixture.debugElement.query(By.css('.photo-details__favorite-btn'));
    expect(button.nativeElement.textContent).toContain('Remove from Favorites');

    component.toggleFavorite();
    fixture.detectChanges();
    expect(button.nativeElement.textContent).toContain('Add to Favorites');
  });
});
