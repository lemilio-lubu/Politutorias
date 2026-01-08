import { Body, Controller, Post, HttpCode } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiCreatedResponse, ApiBadRequestResponse, ApiConflictResponse, ApiOkResponse, ApiInternalServerErrorResponse, ApiUnauthorizedResponse } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { CreateUserDto } from './dto/create-user.dto';
import { RegisterSuccessResponse } from './dto/register-success.response';
import { LoginRequestDto } from './dto/login-request.dto';
import { DemoLoginRequestDto } from './dto/demo-login-request.dto';
import { LoginResponse } from './dto/login-response.dto';

@ApiTags('auth')
@Controller('api/auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  @HttpCode(201)
  @ApiOperation({
    summary: 'Registrar nuevo usuario',
    description: 'Crea una nueva cuenta de usuario con nombre completo, correo y contraseña (mínimo 8 caracteres)'
  })
  @ApiCreatedResponse({
    description: 'Usuario registrado exitosamente',
    type: RegisterSuccessResponse,
    example: {
      message: 'Usuario registrado exitosamente',
      user: {
        id: 'a1b2c3d4-e5f6-7890-1234-567890abcdef',
        email: 'juan.perez@universidad.edu.ec',
        nombre: 'Juan Pérez'
      }
    }
  })
  @ApiBadRequestResponse({
    description: 'Validación fallida (campos vacíos, formato inválido, contraseña muy corta)',
    example: { statusCode: 400, message: ['La contraseña debe tener al menos 8 caracteres.'], error: 'Bad Request' }
  })
  @ApiConflictResponse({
    description: 'El correo electrónico ya está registrado',
    example: { statusCode: 409, message: 'El correo electrónico ya está registrado.', error: 'Conflict' }
  })
  @ApiInternalServerErrorResponse({ description: 'Error interno del servidor' })
  async register(@Body() createUserDto: CreateUserDto) {
    return this.authService.register(createUserDto);
  }

  @Post('login')
  @HttpCode(200)
  @ApiOperation({
    summary: 'Iniciar sesión',
    description: 'Autentica un usuario registrado y retorna un token JWT de acceso'
  })
  @ApiOkResponse({
    description: 'Autenticación exitosa',
    type: LoginResponse,
    example: {
      access_token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
      user: {
        id: 'user123',
        email: 'ejemplo@universidad.edu.ec',
        role: 'estudiante'
      }
    }
  })
  @ApiBadRequestResponse({
    description: 'Datos de entrada inválidos (email o contraseña vacíos, formato incorrecto)',
    example: { statusCode: 400, message: ['El correo electrónico debe ser una dirección válida.'], error: 'Bad Request' }
  })
  @ApiUnauthorizedResponse({
    description: 'Credenciales inválidas',
    example: { statusCode: 401, message: 'Credenciales inválidas.', error: 'Unauthorized' }
  })
  @ApiInternalServerErrorResponse({ description: 'Error interno del servidor' })
  async login(@Body() loginDto: LoginRequestDto) {
    return this.authService.validateAndLogin(loginDto.email, loginDto.password);
  }

  @Post('demo-login')
  @HttpCode(200)
  @ApiOperation({
    summary: 'Iniciar sesión demo',
    description: 'Crea una sesión de demostración para un rol específico (estudiante o tutor)'
  })
  @ApiOkResponse({
    description: 'Sesión demo creada exitosamente',
    type: LoginResponse,
    example: {
      access_token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
      user: {
        id: 'demo_estud23',
        email: 'demo.estudiante@universidad.edu.ec',
        role: 'estudiante'
      }
    }
  })
  @ApiBadRequestResponse({
    description: 'Rol inválido o no especificado',
    example: { statusCode: 400, message: ['El rol debe ser "estudiante" o "tutor".'], error: 'Bad Request' }
  })
  @ApiInternalServerErrorResponse({ description: 'Error interno del servidor' })
  async demoLogin(@Body() demoDto: DemoLoginRequestDto) {
    return this.authService.createDemoSession(demoDto.role);
  }
}
