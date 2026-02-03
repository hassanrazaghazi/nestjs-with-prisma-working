import { Injectable, NestMiddleware, HttpStatus } from '@nestjs/common';
import { ShelterService } from 'src/Shelter/shelter.service';
import { RequestTypes, ResponseTypes } from 'Types/common.types';

@Injectable()
export class CheckShelterMiddleware implements NestMiddleware {
  constructor(private readonly shelterService: ShelterService) {}

  async use(req: RequestTypes, res: ResponseTypes, next: () => void) {
    console.log('Check shelter id middleware executed');

    const rawShelterId = req.headers['x-shelter-id'];

    // 1. Check if header exists
    if (!rawShelterId) {
      return res.status(HttpStatus.BAD_REQUEST).json({
        message: 'Shelter ID header is missing',
      });
    }

    try {
      // 2. Parse and Validate ID
      const shelterId = parseInt(rawShelterId as string, 10);
      if (isNaN(shelterId)) {
        throw new Error('Invalid ID format');
      }

      // 3. Await the DB check
      const shelter = await this.shelterService.getShelterById(shelterId);

      if (!shelter) {
        return res.status(HttpStatus.NOT_FOUND).json({
          message: 'Shelter not found',
        });
      }

      // 4. Attach to request and move to the next step
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      req.body.shelter = shelter;
      next(); // Called ONLY when everything is successful
    } catch (error: any) {
      return res.status(HttpStatus.BAD_REQUEST).json({
        message: `Shelter id is invalid or check failed: ${error}`,
      });
    }
    // No next() at the bottom!
    // This ensures execution only continues if the logic above allows it.
  }
}
