import { Injectable } from '@nestjs/common';
import { CatRepository } from 'repositories/cat.repo';
import { CatMessage, CatsTypes } from 'Types/cat.types';

@Injectable()
export class CatService {
  constructor(private readonly catRepository: CatRepository) {}
  async createCat(data: any) {
    return await this.catRepository.create(data);
  }

  getCatMessage(): CatMessage {
    return { message: 'Meow!' };
  }

  getCats(): CatsTypes['cats'] {
    return ['Whiskers', 'Fluffy', 'Mittens'];
  }
}
