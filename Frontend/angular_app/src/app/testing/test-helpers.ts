import { NO_ERRORS_SCHEMA, Type } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterTestingModule } from '@angular/router/testing';
import { PricesPipe } from '../pipes/prices.pipe';

/**
 * Módulos que necesita casi cualquier componente de la app en los tests:
 * HTTP simulado (ninguna petición sale de verdad), router y formularios reactivos.
 */
export const TEST_IMPORTS = [HttpClientTestingModule, RouterTestingModule, ReactiveFormsModule];

/**
 * Prepara un componente aislado: los componentes hijos se ignoran
 * (NO_ERRORS_SCHEMA) para probar cada pieza por separado.
 */
export async function setupComponent<T>(component: Type<T>): Promise<ComponentFixture<T>> {
  await TestBed.configureTestingModule({
    imports: TEST_IMPORTS,
    declarations: [component, PricesPipe],
    schemas: [NO_ERRORS_SCHEMA]
  }).compileComponents();
  return TestBed.createComponent(component);
}
