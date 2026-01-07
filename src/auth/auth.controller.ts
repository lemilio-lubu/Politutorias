import { Body, Controller, Post, HttpCode } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiCreatedResponse, ApiBadRequestResponse, ApiConflictResponse, ApiOkResponse } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { CreateUserDto } from './dto/create-user.dto';
import { RegisterSuccessResponse } from './dto/register-success.response';
import { LoginRequestDto } from './dto/login-request.dto';
import { DemoLoginRequestDto } from './dto/demo-login-request.dto';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  @HttpCode(201)
  @ApiOperation({ summary: 'Registrar nuevo usuario' })
  @ApiCreatedResponse({ description: 'Usuario registrado exitosamente', type: RegisterSuccessResponse })
  @ApiBadRequestResponse({ description: 'Datos de entrada inválidos' })
  @ApiConflictResponse({ description: 'El correo electrónico ya está registrado.' })
  async register(@Body() createUserDto: CreateUserDto) {
    return this.authService.register(createUserDto);
  }

  @Post('login')
  @HttpCode(200)
  @ApiOperation({ summary: 'Iniciar sesión (login)' })
  @ApiOkResponse({ description: 'Autenticación exitosa' })
  @ApiBadRequestResponse({ description: 'Datos de entrada inválidos' })
  async login(@Body() loginDto: LoginRequestDto) {
    return this.authService.validateAndLogin(loginDto.email, loginDto.password);
  }

  @Post('demo-login')
  @HttpCode(200)
  @ApiOperation({ summary: 'Iniciar sesión demo para un rol' })
  @ApiOkResponse({ description: 'Demo login exitoso' })
  @ApiBadRequestResponse({ description: 'Rol demo inválido' })
  async demoLogin(@Body() demoDto: DemoLoginRequestDto) {
    return this.authService.createDemoSession(demoDto.role);
  }
}
