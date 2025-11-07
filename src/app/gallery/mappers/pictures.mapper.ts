import { Picture } from '@gallery/interfaces/picture.interface';
import { Result } from '@gallery/interfaces/picturesApiResponse.interface';

const API_BASE_URL = 'http://localhost:3000';

export class PicturesMapper {
  static PicturesApiResponseResultToPicture(result: Result): Picture {
    const picture: Picture = {
      id: result.id,
      url: `${API_BASE_URL}${result.url}`,
      title: result.title,
      description: result.description,
      creationDate: result.creationDate.toString(),
    };
    return picture;
  }

  static PicturesApiResponseResultToPictureArray(results: Result[]): Picture[] {
    return results.map(this.PicturesApiResponseResultToPicture);
  }
}
