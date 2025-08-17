import { Component, Input, OnInit, ViewEncapsulation } from '@angular/core';
import { ThemePalette } from '@angular/material/core';

@Component({
  selector: 'app-progress-spinner',
  templateUrl: './progress-spinner.component.html',
  styleUrls: ['./progress-spinner.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class ProgressSpinnerComponent implements OnInit {

  @Input() height: number = 200;
  @Input() diameter: number = 50;
  @Input() color: ThemePalette = 'warn';

  ngOnInit(): void {}

}
