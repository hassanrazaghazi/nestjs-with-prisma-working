import { CheckShelterMiddleware } from './check-shelter.middleware';

describe('CheckShelterMiddleware', () => {
  it('should be defined', () => {
    expect(new CheckShelterMiddleware()).toBeDefined();
  });
});
