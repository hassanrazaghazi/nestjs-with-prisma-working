import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { prisma } from 'lib/prisma';

@Injectable()
export class ShelterRepository {
  async create(data: Prisma.ShelterCreateInput) {
    return await prisma.shelter.create({ data });
  }

  async findAll() {
    return await prisma.shelter.findMany();
  }

  async findById(id: number) {
    return await prisma.shelter.findUnique({
      where: {
        id: id,
      },
    });
  }
}
