import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEmail, IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateUserDto {
  @ApiProperty({
    example: 'name',
    description: 'user name',
  })
  @IsString()
  'name': string;

  @ApiProperty({
    example: 'user@gmail.com',
    description: 'user email',
  })
  @IsEmail()
  'email': string;

  @ApiPropertyOptional({
    example: '1234567890',
    description: 'user mobile number',
  })
  @IsOptional()
  @IsNumber()
  'phone'?: number;
}
