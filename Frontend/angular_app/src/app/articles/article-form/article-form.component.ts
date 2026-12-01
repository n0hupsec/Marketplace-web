import { Component, Input, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { UntypedFormGroup, UntypedFormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ArticlesService } from 'src/app/services/articles.service';
import { ToastService } from 'src/app/services/toast.service';

@Component({
    selector: 'app-article-form',
    templateUrl: './article-form.component.html',
    styleUrls: ['./article-form.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class ArticleFormComponent implements OnInit {

  form: UntypedFormGroup = new UntypedFormGroup({});
  isLoading: boolean = false;
  @Input() article: any = {};
  @Input() saveMode: string = '';

  constructor(private articlesService: ArticlesService,
              private toastService: ToastService,
              private router: Router) { }

  ngOnInit(): void {
    this.form = new UntypedFormGroup({
      sku: new UntypedFormControl('', [Validators.required, Validators.minLength(4)]),
      marca: new UntypedFormControl('', [Validators.required]),
      modelo: new UntypedFormControl('', [Validators.required]),
      genero: new UntypedFormControl('Mujer'),
      descripcion: new UntypedFormControl('')
    })
  }

  ngOnChanges() {
    this.form.patchValue(this.article);
  }

  saveArticulo(): void {
    this.isLoading = true;
    if (this.saveMode === 'update') {
      this.articlesService.putArticle(this.article.id, this.form.value)
                          .subscribe({
                            next: (data: any) => {
                              this.isLoading = false;
                              this.router.navigate(['/articles']);
                            },
                            error: (err: any) => {
                              this.isLoading = false;
                            }
                          })
    } else {
      this.articlesService.postArticle(this.form.value)
                          .subscribe({
                            next: (data: any) => {
                              this.isLoading = false;
                              this.toastService.setToastMessages(data.message, 'success');
                              this.router.navigate(['/articles']);
                            },
                            error: (err: any) => {
                              this.isLoading = false;
                              this.toastService.setToastMessages(err.error.message, 'warning')
                            }
                          })
    }

  }

}
