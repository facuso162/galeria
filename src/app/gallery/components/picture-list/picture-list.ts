import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { Picture } from '@gallery/interfaces/picture.interface';
import { PictureListItem } from './picture-list-item/picture-list-item';

@Component({
  selector: 'gallery-picture-list',
  imports: [PictureListItem],
  templateUrl: './picture-list.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PictureList {
  pictures = input.required<Picture[]>();
}
