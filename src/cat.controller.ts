import { Controller, Get, Post } from '@nestjs/common';
import { CatService } from './cat.service';
import { type CatMessage, CatsTypes } from 'Types/cat.types';
import { Prisma } from '@prisma/client';
import { type ResponseTypes, type RequestTypes } from 'Types/common.types';

@Controller('cats')
export class CatController {
  constructor(private readonly catService: CatService) {}

  @Post('/')
  async createCat(req: RequestTypes, res: ResponseTypes): Promise<void> {
    const resp = await this.catService.createCat(
      req.body as Prisma.CatCreateInput,
    );
    res.status(201).json(resp);
  }

  @Get('/')
  getCats(): CatsTypes['cats'] {
    return this.catService.getCats();
  }

  @Get('message')
  getCatMessage(): CatMessage {
    return this.catService.getCatMessage();
  }
}
