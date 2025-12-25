import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { By } from '@angular/platform-browser';
import { Location } from '@angular/common';
import { HeaderComponent } from './header.component';

@Component({
  standalone: true,
  template: ''
})
class DummyComponent {}

describe('HeaderComponent', () => {
  let fixture: ComponentFixture<HeaderComponent>;
  let router: Router;
  let location: Location;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ HeaderComponent ],
      providers: [ provideRouter([
        { path: '', component: DummyComponent },
        { path: 'favorites', component: DummyComponent }
      ])]
    }).compileComponents();

    router = TestBed.inject(Router);
    location = TestBed.inject(Location);

    fixture = TestBed.createComponent(HeaderComponent);
    router.initialNavigation();
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the toolbar', () => {
    const toolbar = fixture.debugElement.query(
      By.css('[data-test-id="header-toolbar"]')
    );

    expect(toolbar).toBeTruthy();
  });

  it('should render navigation', () => {
    const nav = fixture.debugElement.query(
      By.css('[data-test-id="header-nav"]')
    );

    expect(nav).toBeTruthy();
    expect(nav.attributes['role']).toBe('navigation');
  });

  it('should render Photos and Favorites links', () => {
    const photosLink = fixture.debugElement.query(
      By.css('[data-test-id="link-photos"]')
    );
    const favoritesLink = fixture.debugElement.query(
      By.css('[data-test-id="link-favorites"]')
    );

    expect(photosLink.nativeElement.textContent.trim()).toBe('Photos');
    expect(favoritesLink.nativeElement.textContent.trim()).toBe('Favorites');
  });

  it('should navigate to "/favorites" when Favorites is clicked', async () => {
    fixture.debugElement
      .query(By.css('[data-test-id="link-favorites"]'))
      .nativeElement.click();

    await fixture.whenStable();
    expect(location.path()).toBe('/favorites');
  });

  it('should set active class on Photos for root route', async () => {
    await router.navigateByUrl('/');
    fixture.detectChanges();

    const photosLink = fixture.debugElement.query(
      By.css('[data-test-id="link-photos"]')
    );

    expect(photosLink.nativeElement.classList).toContain('active');
  });

  it('should set active class on Favorites for /favorites route', async () => {
    await router.navigateByUrl('/favorites');
    fixture.detectChanges();

    const favoritesLink = fixture.debugElement.query(
      By.css('[data-test-id="link-favorites"]')
    );

    expect(favoritesLink.nativeElement.classList).toContain('active');
  });
});
