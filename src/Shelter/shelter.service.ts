// 1. Import 'Prisma' for types and 'prisma' for the instance
import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { ShelterRepository } from 'repositories/shelter.repo';

@Injectable()
export class ShelterService {
  constructor(private readonly shelterRepository: ShelterRepository) {}

  // 2. Use Prisma.ShelterCreateInput (Note the Capital P)
  async createShelter(data: Prisma.ShelterCreateInput) {
    return await this.shelterRepository.create(data);
  }

  async getAllShelters() {
    return await this.shelterRepository.findAll();
  }

  async getShelterById(id: number) {
    return await this.shelterRepository.findById(id);
  }
}
