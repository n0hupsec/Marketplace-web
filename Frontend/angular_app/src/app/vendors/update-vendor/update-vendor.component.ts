import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { VendorsService } from 'src/app/services/vendors.service';

@Component({
    selector: 'app-update-vendor',
    templateUrl: './update-vendor.component.html',
    styleUrls: ['./update-vendor.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class UpdateVendorComponent implements OnInit {

  vendor: any = {};
  id: string = '';

  constructor(private activatedRoute: ActivatedRoute,
              private vendorsService: VendorsService) { }

  ngOnInit(): void {
    this.id = this.activatedRoute.snapshot.params['id'];
    this.vendorsService.getVendor(this.id)
                       .subscribe({
                         next: (data: any) => {
                           this.vendor = data;
                         },
                         error: (err: any) => {
                           console.log(err);
                         }
                       })
  }

}
