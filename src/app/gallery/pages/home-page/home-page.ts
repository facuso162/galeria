import {
  Component,
  ElementRef,
  inject,
  signal,
  ViewChild,
} from '@angular/core';
import { PictureList } from '@gallery/components/picture-list/picture-list';
import { Picture } from '@gallery/interfaces/picture.interface';
import { PicturesService } from '@gallery/services/pictures.service';

@Component({
  selector: 'gallery-home-page',
  imports: [PictureList],
  templateUrl: './home-page.html',
})
export class HomePage {
  picturesService = inject(PicturesService);

  pictures = signal<Picture[]>([]);
  currentPage = signal(1);
  hasNext = signal(true);

  @ViewChild('sentinel', { static: true })
  sentinelRef!: ElementRef<HTMLDivElement>;

  ngAfterViewInit() {
    const observer = new IntersectionObserver((entries) => {
      const entry = entries[0];
      if (entry.isIntersecting && this.hasNext()) this.loadNextPage();
    });
    observer.observe(this.sentinelRef.nativeElement);
  }

  loadNextPage() {
    if (!this.picturesService.picturesLoadingStatus()) return;

    const nextPage = this.currentPage();

    this.picturesService.getPictures(nextPage).subscribe({
      next: ({ pictures: newPictures, hasNext }) => {
        if (newPictures.length > 0) {
          this.pictures.update((prevPictures) => [
            ...prevPictures,
            ...newPictures,
          ]);
          this.currentPage.update((prevCurrentPage) => prevCurrentPage + 1);
        }
        this.hasNext.set(hasNext);
      },
      error: (err) => {
        console.error('Error loading next page:', err);
        // luego podríamos mostrar un mensaje de error en la UI
      },
    });
  }
}
