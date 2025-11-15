import { MinLength, IsString } from 'class-validator';
import { Transform } from 'class-transformer';

export class UserDto {
  @Transform(({ value }) => {
    if (value === 'shivam') return 'VIP';
    return value;
  })
  @IsString()
  @MinLength(3)
  name: string;

  @IsString()
  type: string;
}
