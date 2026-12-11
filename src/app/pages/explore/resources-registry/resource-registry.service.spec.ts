import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ResourceRegistryService } from './resource-registry.service';

describe('ResourceRegistryService', () => {
  it('requests only the facets that documents can be filtered by', () => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    TestBed.inject(ResourceRegistryService).getDocument(0, 10, [{ key: 'country', values: ['GR', 'FR'] }], false).subscribe();

    const { params } = TestBed.inject(HttpTestingController).expectOne(request => request.url.endsWith('/documents')).request;
    expect(params.getAll('browseBy')).toEqual(['language', 'country', 'tags', 'status']);
    expect(params.getAll('country')).toEqual(['GR,FR']);
    expect(params.getAll('status')).toEqual(['APPROVED']);
  });
});
