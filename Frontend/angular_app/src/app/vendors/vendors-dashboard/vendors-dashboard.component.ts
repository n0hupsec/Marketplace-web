import { Component, ElementRef, OnInit, ViewChild, ChangeDetectionStrategy } from '@angular/core';
import { VendorsService } from 'src/app/services/vendors.service';

@Component({
    selector: 'app-vendors-dashboard',
    templateUrl: './vendors-dashboard.component.html',
    styleUrls: ['./vendors-dashboard.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class VendorsDashboardComponent implements OnInit {

  @ViewChild('overlay') overlayRef: ElementRef = new ElementRef({});
  @ViewChild('overlaySmall') overlaySmallRef: ElementRef = new ElementRef({});

  pageState: any = {
    currentNumberPage: 0,
    lastPage: null,
    isFirstPage: true,
    isLastPage: false
  }
  isLoading: boolean = false;
  vendors: Array<any> = [];
  vendorIndex: number = 0;
  vendorDeleteId: string = '';
  isDeleting: boolean = false;

  constructor(private vendorsService: VendorsService) { }

  ngOnInit(): void {
    this.getVendors(this.pageState.currentNumberPage);
  }

  getVendors(numberPage: number): void {
    this.isLoading = true;
    this.vendorsService.getVendors(numberPage)
                       .subscribe({
                         next: (data: any) => {
                           this.vendors = data.content;
                           this.pageState.lastPage = data.totalPages - 1;
                           this.pageState.isFirstPage = data.first;
                           this.pageState.isLastPage = data.last;
                           this.isLoading = false;
                         },
                         error: (err: any) => {
                           console.log(err);
                           this.isLoading = false;
                          }
                       })
  }

  firstPage() {
    this.pageState.currentNumberPage = 0;
    this.getVendors(this.pageState.currentNumberPage);
  }

  previousPage() {
    this.pageState.currentNumberPage--;
    this.getVendors(this.pageState.currentNumberPage);
  }

  nextPage() {
    this.pageState.currentNumberPage++;
    this.getVendors(this.pageState.currentNumberPage);
  }

  lastPage() {
    this.pageState.currentNumberPage = this.pageState.lastPage;
    this.getVendors(this.pageState.currentNumberPage);
  }

  toggleModal() {
    if (this.overlayRef.nativeElement.classList.contains('display')) {
      this.overlayRef.nativeElement.classList.toggle('open');
      setTimeout(() => {
        this.overlayRef.nativeElement.classList.toggle('display');
      }, 600);
    } else {
      this.overlayRef.nativeElement.classList.toggle('display');
      setTimeout(() => {
        this.overlayRef.nativeElement.classList.toggle('open');
      }, 100);
    }
  }

  toggleSmallModal() {
    if (this.overlaySmallRef.nativeElement.classList.contains('display')) {
      this.overlaySmallRef.nativeElement.classList.toggle('open');
      setTimeout(() => {
        this.overlaySmallRef.nativeElement.classList.toggle('display');
      }, 600);
    } else {
      this.overlaySmallRef.nativeElement.classList.toggle('display');
      setTimeout(() => {
        this.overlaySmallRef.nativeElement.classList.toggle('open');
      }, 100);
    }
  }

  showVendor(index: number): void {
    this.vendorIndex = index;
    this.toggleModal();
  }

  setVendorDeleteId(id: string): void {
    this.vendorDeleteId = id;
    this.toggleSmallModal();
  }

  deleteVendor(): void {
    this.isDeleting = true;
    this.vendorsService.deleteVendor(this.vendorDeleteId)
                       .subscribe({
                         next: (data: any) => {
                           this.toggleSmallModal();
                           setTimeout(() => {
                             this.isDeleting = false;
                           }, 600);
                           this.getVendors(this.pageState.currentNumberPage);
                         },
                         error: (err: any) => {
                           this.toggleSmallModal();
                           setTimeout(() => {
                             this.isDeleting = false;
                           }, 600);
                           console.log(err);
                         }
                       })
  }

}
