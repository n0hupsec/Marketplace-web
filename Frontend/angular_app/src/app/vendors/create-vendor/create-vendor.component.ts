import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'app-create-vendor',
    templateUrl: './create-vendor.component.html',
    styleUrls: ['./create-vendor.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class CreateVendorComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
