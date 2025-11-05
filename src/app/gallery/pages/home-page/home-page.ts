import { Component } from '@angular/core';
import { PictureList } from '@gallery/components/picture-list/picture-list';

@Component({
  selector: 'gallery-home-page',
  imports: [PictureList],
  templateUrl: './home-page.html',
})
export class HomePage {}
