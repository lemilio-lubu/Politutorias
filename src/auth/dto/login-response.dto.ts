import { ApiProperty } from '@nestjs/swagger';
import { UserResponse } from './register-success.response';

export class LoginResponse {
  @ApiProperty({
    description: 'Token JWT para autenticación',
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c2VyMTIzIiwicm9sZSI6ImVzdHVkaWFudGUifQ...'
  })
  access_token: string;

  @ApiProperty({ type: UserResponse })
  user: UserResponse;
}
