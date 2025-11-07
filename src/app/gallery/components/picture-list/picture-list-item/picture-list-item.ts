import { Component, input } from '@angular/core';

@Component({
  selector: 'gallery-picture-list-item',
  imports: [],
  templateUrl: './picture-list-item.html',
})
export class PictureListItem {
  id = input<string>();
  url = input<string>();
  title = input<string>();
}
