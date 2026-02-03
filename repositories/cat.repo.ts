import { Prisma } from '@prisma/client';
import { prisma } from '../lib/prisma';
import { Injectable } from '@nestjs/common';

@Injectable()
export class CatRepository {
  async create(data: Prisma.CatCreateInput) {
    return prisma.cat.create({ data });
  }

  async findAll() {
    return prisma.cat.findMany();
  }

  async findById(id: number) {
    return prisma.cat.findUnique({
      where: {
        id: id,
      },
    });
  }
}
