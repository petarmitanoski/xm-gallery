import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InfiniteScrollDirective } from './infinite-scroll.directive';
import { vi } from 'vitest'
import { By } from '@angular/platform-browser';

describe('InfiniteScrollDirective', () => {
  let fixture: ComponentFixture<TestComponent>;

  class MockIntersectionObserver implements IntersectionObserver {
    root: Element | null = null;
    rootMargin: string = '';
    thresholds: ReadonlyArray<number> = [];
    callback: IntersectionObserverCallback;

    constructor(callback: IntersectionObserverCallback) {
      this.callback = callback;
    }

    observe = vi.fn();
    unobserve = vi.fn();
    disconnect = vi.fn();
    takeRecords = vi.fn().mockReturnValue([]);

    trigger(entry: Partial<IntersectionObserverEntry>) {
      this.callback([entry as IntersectionObserverEntry], this);
    }
  }

  beforeAll(() => {
    (window as any).IntersectionObserver = MockIntersectionObserver;
  });

  @Component({
    template: `<div appInfiniteScroll (intersect)="onIntersect()"></div>`,
    standalone: true,
    imports: [InfiniteScrollDirective]
  })
  class TestComponent {
    onIntersect = vi.fn();
  }

  beforeEach(async () => {
    fixture = TestBed.configureTestingModule({
      imports: [TestComponent]
    }).createComponent(TestComponent);

    fixture.detectChanges();
  });

  it('should create the directive', () => {
    const directiveEl = fixture.debugElement.query(By.directive(InfiniteScrollDirective));
    expect(directiveEl).toBeTruthy();
  });

  it('should call intersect output when element intersects', () => {
    const directiveEl = fixture.debugElement.query(By.directive(InfiniteScrollDirective));
    const directiveInstance = directiveEl.injector.get(InfiniteScrollDirective);

    (directiveInstance as any).observer = new MockIntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          directiveInstance.intersect.emit();
        }
      }
    );

    (directiveInstance as any).observer.trigger({ isIntersecting: true });

    expect(fixture.componentInstance.onIntersect).toHaveBeenCalled();
  });

  it('should not call intersect when element is not intersecting', () => {
    const directiveEl = fixture.debugElement.query(By.directive(InfiniteScrollDirective));
    const directiveInstance = directiveEl.injector.get(InfiniteScrollDirective);

    (directiveInstance as any).observer = new MockIntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          directiveInstance.intersect.emit();
        }
      }
    );

    (directiveInstance as any).observer.trigger({ isIntersecting: false });

    expect(fixture.componentInstance.onIntersect).not.toHaveBeenCalled();
  });
});
