import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import {
  GetPicturesAPIResponse,
} from '@gallery/interfaces/picturesApiResponse.interface';
import { PicturesMapper } from '@gallery/mappers/pictures.mapper';
import { catchError, finalize, map, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PicturesService {
  private http = inject(HttpClient);
  private picturesLoading = signal<boolean>(false);
  picturesLoadingStatus() {
    return this.picturesLoading.asReadonly();
  }

  getPictures(page: number) {
    this.picturesLoading.set(true);

    return this.http
      .get<GetPicturesAPIResponse>('http://localhost:3000/api/pictures', {
        params: { page },
      })
      .pipe(
        // transformar la respuesta de API → array de Picture
        map((response) => {
          if (!response.success || !response.data)
            return { pictures: [], hasNext: false };

          const data = response.data;
          const results = data.results;
          const hasNext = data.hasNext;
          const pictures =
            PicturesMapper.GetPicturesApiResponseResultToPictureArray(results);

          return { pictures, hasNext };
        }),
        catchError((err) => {
          console.error(err);
          return throwError(() => new Error('Error cargando mas imagenes'));
        }),
        finalize(() => this.picturesLoading.set(false))
      );
  }

  picturesLoadingStatus() {
    return this.picturesLoading.asReadonly();
  }
}
