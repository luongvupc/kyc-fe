# KYC Frontend Application

This is a KYC (Know Your Customer) verification frontend application with authentication.

## Features

- **User Authentication**: Login system with email and password
- **Token Management**: Automatic storage and usage of access tokens
- **KYC Integration**: Sumsub WebSDK integration for identity verification
- **Session Management**: Automatic logout on token expiration
- **Modern UI**: Clean and responsive design

## File Structure

- `index.html` - Main entry point that checks authentication and redirects accordingly
- `login.html` - Login page with authentication form
- `kyc.html` - KYC verification interface (requires authentication)
- `package.json` - Project dependencies and scripts

## How to Use

### Starting the Application

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   # or
   npm run serve
   ```

3. Open your browser and navigate to `http://localhost:9889/`

### Authentication Flow

1. **First Visit**: Users are redirected to the login page
2. **Login**: Enter email and password to authenticate
3. **Token Storage**: Access token is stored in localStorage
4. **KYC Interface**: Authenticated users are redirected to the KYC verification interface
5. **Logout**: Users can logout manually or are automatically logged out on token expiration

### API Endpoints

The application expects the following backend API:

- **Login**: `POST http://localhost:3000/auth/login`
  - Request body: `{ "email": "user@example.com", "password": "password" }`
  - Response: `{ "access_token": "jwt_token_here" }`

- **KYC Token**: `GET https://961d9fcfd9bd.ngrok-free.app/kyc/sumsub-token?userId=1`
  - Headers: `Authorization: Bearer {access_token}`
  - Response: `{ "token": "sumsub_token_here" }`

## Security Features

- **Token Validation**: Automatic check for valid access tokens
- **Automatic Logout**: Users are logged out when tokens expire (401 responses)
- **Secure Storage**: Access tokens stored in localStorage
- **CORS Handling**: Proper headers for cross-origin requests

## Development

### Backend Requirements

Make sure your backend server is running on `http://localhost:3000` with the following endpoints:

1. **POST /auth/login** - User authentication
2. **GET /kyc/sumsub-token** - KYC token generation

### Testing

To test the application:

1. Start your backend server on port 3000
2. Start the frontend server: `npm start`
3. Open `http://localhost:9889/app.html`
4. Use valid credentials to login
5. Complete the KYC verification process

## Troubleshooting

- **CORS Issues**: Ensure your backend allows requests from `http://localhost:9889`
- **Token Expiration**: Users are automatically redirected to login when tokens expire
- **Network Errors**: Check that your backend server is running and accessible

## Browser Compatibility

This application works with modern browsers that support:
- ES6+ JavaScript
- Fetch API
- localStorage
- CSS Grid and Flexbox 