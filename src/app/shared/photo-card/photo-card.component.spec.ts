import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PhotoCardComponent } from './photo-card.component';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { By } from '@angular/platform-browser';
import { MatIconModule } from '@angular/material/icon';
import { Photo } from '../../models/photo.model';

describe('PhotoCardComponent', () => {
  let component: PhotoCardComponent;
  let fixture: ComponentFixture<PhotoCardComponent>;

  const mockPhoto: Photo = {
    id: '1',
    author: 'Test Photo',
    thumbnailUrl: 'https://example.com/photo.jpg',
    downloadUrl: 'https://example.com/thumb.jpg'
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PhotoCardComponent, MatCardModule, MatButtonModule, MatIconModule]
    }).compileComponents();

    fixture = TestBed.createComponent(PhotoCardComponent);
    component = fixture.componentInstance;

    fixture.componentRef.setInput('photo', mockPhoto);
    fixture.componentRef.setInput('isFavorite', false);
    fixture.componentRef.setInput('showFavoriteButton', true);

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the photo image', () => {
    const imgEl: HTMLImageElement = fixture.debugElement.query(By.css('.photo-card__image')).nativeElement;
    expect(imgEl.src).toBe(mockPhoto.thumbnailUrl);
    expect(imgEl.alt).toBe('Photo 1');
  });

  it('should show favorite button when showFavoriteButton is true', () => {
    const btnEl = fixture.debugElement.query(By.css('.photo-card__favorite-btn'));
    expect(btnEl).toBeTruthy();
  });

  it('should hide favorite button when showFavoriteButton is false', () => {
    fixture.componentRef.setInput('showFavoriteButton', false);
    fixture.detectChanges();
    const btnEl = fixture.debugElement.query(By.css('.photo-card__favorite-btn'));
    expect(btnEl).toBeNull();
  });

  it('should show "favorite_border" icon when not favorite', () => {
    const iconEl = fixture.debugElement.query(By.css('mat-icon')).nativeElement;
    expect(iconEl.textContent?.trim()).toBe('favorite_border');
  });

  it('should show "favorite" icon when favorite', () => {
    fixture.componentRef.setInput('isFavorite', true);
    fixture.detectChanges();
    const iconEl = fixture.debugElement.query(By.css('mat-icon')).nativeElement;
    expect(iconEl.textContent?.trim()).toBe('favorite');
  });
});
