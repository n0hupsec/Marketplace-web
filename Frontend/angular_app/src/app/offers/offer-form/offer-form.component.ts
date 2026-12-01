import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { ArticlesService } from 'src/app/services/articles.service';
import { OffersService } from 'src/app/services/offers.service';
import { VendorsService } from 'src/app/services/vendors.service';

@Component({
    selector: 'app-offer-form',
    templateUrl: './offer-form.component.html',
    styleUrls: ['./offer-form.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class OfferFormComponent implements OnInit {

  form: UntypedFormGroup = new UntypedFormGroup({});
  articles: Array<any> = [];
  selectedArticle: any = {};
  vendors: Array<any> = [];
  selectedVendor: any = {};

  constructor(private articulosService: ArticlesService,
              private vendorsService: VendorsService,
              private offersService: OffersService,
              private router: Router) { }

  ngOnInit(): void {
    this.form = new UntypedFormGroup({
      articuloTerm: new UntypedFormControl(''),
      articulo: new UntypedFormGroup({
        marca: new UntypedFormControl(''),
        modelo: new UntypedFormControl(''),
        genero: new UntypedFormControl(''),
      }),
      proveedorTerm: new UntypedFormControl(''),
      proveedor: new UntypedFormGroup({
        nombre: new UntypedFormControl(''),
        cif: new UntypedFormControl(''),
        localidad: new UntypedFormControl(''),
      }),
      precio: new UntypedFormControl(null),
      plazoEntregaDias: new UntypedFormControl(null)
    })
    this.searchArticles();
    this.searchVendors();
  }

  searchArticles() {
    this.form.get('articuloTerm')?.valueChanges
             .subscribe((data: any) => {
               if (data.length > 0) {
                this.articulosService.getArticlesByModel(data)
                                     .subscribe({
                                        next: (data: any) => {
                                          this.articles = data.articulos;
                                        },
                                        error: (err: any) => {
                                          console.log(err);
                                        }
                                     })
               } else {
                this.articles = [];
               }
             }) 
  }

  setSelectedArticle(article: any): void {
    this.selectedArticle = article;
    this.articles = [];
    this.form.controls['articuloTerm'].setValue('');
    this.form.controls['articulo'].patchValue(article);
  }

  searchVendors() {
    this.form.get('proveedorTerm')?.valueChanges
             .subscribe((data: any) => {
              if (data.length > 0) {
                this.vendorsService.searchVendors(data)
                                   .subscribe({
                                    next: (res: any) => {
                                      this.vendors = res;
                                    },
                                    error: (err: any) => {
                                      console.log(err);
                                    }
                                   })
              } else {
                this.vendors = [];
              }
             })
  }

  setSelectedVendor(vendor: any): void {
    this.selectedVendor = vendor;
    this.vendors = [];
    this.form.controls['proveedorTerm'].setValue('');
    this.form.controls['proveedor'].patchValue(vendor);
  }

  sendOffer(): void {
    const offer = {
      articulo: {
        id: this.selectedArticle.id
      },
      proveedor: {
        id: this.selectedVendor.id
      },
      precio: this.form.get('precio')?.value,
      plazoEntregaDias: this.form.get('plazoEntregaDias')?.value
    }
    this.offersService.postOffer(offer)
                      .subscribe({
                        next: (data: any) => {
                          this.router.navigate(['/offers']);
                        },
                        error: (err: any) => {
                          console.log(err);
                        }
                      })
  }


}
