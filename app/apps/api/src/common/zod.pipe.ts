import { BadRequestException, PipeTransform } from '@nestjs/common';
import { z } from 'zod';

export class ZodValidationPipe<T extends z.ZodType> implements PipeTransform {
  constructor(private readonly schema: T) {}

  transform(value: unknown): z.infer<T> {
    // Express 5 leaves req.body undefined when a request has no body (Express 4 gave {}), so an
    // absent body is validated as an empty object: schemas with only optional fields still pass.
    const result = this.schema.safeParse(value === undefined ? {} : value);
    if (!result.success) {
      throw new BadRequestException({
        statusCode: 400,
        message: 'Validation failed',
        errors: z.flattenError(result.error).fieldErrors,
      });
    }
    return result.data;
  }
}
