import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CatController } from './cat.controller';
import { CatService } from './cat.service';
import { CheckShelterMiddleware } from './check-shelter/check-shelter.middleware';
import { CatRepository } from 'repositories/cat.repo';
import { ShelterRepository } from 'repositories/shelter.repo';
import { ShelterService } from './Shelter/shelter.service';
import { ShelterController } from './Shelter/shelter.controller';

@Module({
  imports: [],
  controllers: [AppController, CatController, ShelterController],
  providers: [
    AppService,
    CatService,
    CatRepository,
    ShelterRepository,
    ShelterService,
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(CheckShelterMiddleware).forRoutes('cats');
  }
}
