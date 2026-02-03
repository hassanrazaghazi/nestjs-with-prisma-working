import { Controller, Get, Post, Req } from '@nestjs/common';
import { type RequestTypes } from 'Types/common.types';
import { ShelterService } from './shelter.service';

@Controller('shelters')
export class ShelterController {
  constructor(private readonly ShelterService: ShelterService) {}

  @Post('/')
  async CreateShelter(@Req() req: RequestTypes) {
    console.log('shelter name is ', req?.body);
    const { name } = req?.body as { name: string };
    return await this.ShelterService.createShelter({ name: name });
  }

  @Get('/')
  async GetShelters() {
    return this.ShelterService.getAllShelters();
  }
}
