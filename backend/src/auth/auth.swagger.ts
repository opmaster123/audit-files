import { applyDecorators } from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiCookieAuth,
} from '@nestjs/swagger';

export const ApiAuthTags = () => ApiTags('Auth');

export const ApiGetProfileDoc = () =>
  applyDecorators(
    ApiCookieAuth(),
    ApiOperation({ summary: 'Get current user profile' }),
    ApiResponse({ status: 200, description: 'Returns the logged-in user profile.' }),
    ApiResponse({ status: 401, description: 'Unauthorized.' }),
  );

export const ApiRegisterDoc = () =>
  applyDecorators(
    ApiOperation({ summary: 'Register a new user' }),
    ApiResponse({ status: 201, description: 'User successfully registered.' }),
    ApiResponse({ status: 400, description: 'Validation error.' }),
    ApiResponse({ status: 409, description: 'Email already exists.' }),
  );

export const ApiLoginDoc = () =>
  applyDecorators(
    ApiOperation({ summary: 'Login user' }),
    ApiResponse({ status: 200, description: 'User successfully logged in.' }),
    ApiResponse({ status: 400, description: 'Validation error.' }),
    ApiResponse({ status: 401, description: 'Invalid credentials.' }),
  );

export const ApiLogoutDoc = () =>
  applyDecorators(
    ApiOperation({ summary: 'Logout user (clears the token cookie)' }),
    ApiResponse({ status: 200, description: 'User successfully logged out.' }),
  );

export const ApiUpdateProfileDoc = () =>
  applyDecorators(
    ApiCookieAuth(),
    ApiOperation({ summary: 'Update user profile' }),
    ApiResponse({ status: 200, description: 'Returns the updated user profile.' }),
    ApiResponse({ status: 400, description: 'Validation error.' }),
    ApiResponse({ status: 401, description: 'Unauthorized.' }),
  );

export const ApiChangePasswordDoc = () =>
  applyDecorators(
    ApiCookieAuth(),
    ApiOperation({ summary: 'Change user password' }),
    ApiResponse({ status: 200, description: 'Password successfully updated.' }),
    ApiResponse({ status: 400, description: 'Validation error or invalid current password.' }),
  );
