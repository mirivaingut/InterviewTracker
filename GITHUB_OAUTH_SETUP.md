# InterviewTracker - GitHub OAuth Setup

## 🚀 Setting up GitHub OAuth Authentication

### 1. Create a GitHub OAuth App

1. Go to [GitHub Settings > Developer settings > OAuth Apps](https://github.com/settings/developers)
2. Click "New OAuth App"
3. Fill in the details:
   - **Application name**: InterviewTracker
   - **Homepage URL**: `http://localhost:3000`
   - **Authorization callback URL**: `http://localhost:8080/login/oauth2/code/github`
4. Click "Register application"

### 2. Get Your Credentials

After creating the app, you'll get:
- **Client ID**: Copy this value
- **Client Secret**: Copy this value

### 3. Configure Environment Variables

#### Backend (.env file in backend root):
```bash
GITHUB_CLIENT_ID=your_github_client_id_here
GITHUB_CLIENT_SECRET=your_github_client_secret_here
```

#### Or set system environment variables:
```bash
export GITHUB_CLIENT_ID=your_github_client_id_here
export GITHUB_CLIENT_SECRET=your_github_client_secret_here
```

### 4. Start the Applications

1. **Start Backend**:
   ```bash
   cd backend
   ./mvnw spring-boot:run
   ```

2. **Start Frontend**:
   ```bash
   cd frontend
   npm run dev
   ```

### 5. Test GitHub OAuth

1. Go to `http://localhost:3000/login`
2. Click "Continue with Git"
3. You'll be redirected to GitHub for authorization
4. After authorization, you'll be redirected back to the dashboard

## 🔧 How It Works

### Backend Flow:
1. User clicks "Continue with Git" → Frontend redirects to `/oauth2/authorization/github`
2. Spring Security initiates OAuth2 flow with GitHub
3. User authorizes the app on GitHub
4. GitHub redirects back to `/login/oauth2/code/github` with authorization code
5. Spring Security exchanges code for access token
6. `OAuth2AuthenticationSuccessHandler` creates JWT token with user info
7. Redirects to frontend with token: `http://localhost:3000/login?token=...&provider=github`

### Frontend Flow:
1. Login page detects `token` and `provider` URL parameters
2. Stores token in AuthContext
3. Redirects to dashboard
4. User is now authenticated!

## 🛠️ Troubleshooting

### Common Issues:

1. **"Invalid client" error**:
   - Check that Client ID and Client Secret are correct
   - Ensure callback URL matches exactly: `http://localhost:8080/login/oauth2/code/github`

2. **"Redirect URI mismatch"**:
   - Make sure the callback URL in GitHub OAuth app matches the backend URL

3. **CORS errors**:
   - Backend is configured to allow `http://localhost:*` origins

4. **Token not received**:
   - Check browser console for errors
   - Verify backend is running on port 8080
   - Check that JWT secret is set (currently using default in code)

### Debug Tips:
- Check backend logs for OAuth2 flow details
- Use browser DevTools Network tab to see redirects
- Verify environment variables are loaded correctly

## 🔒 Security Notes

- **Change the JWT secret** in `OAuth2AuthenticationSuccessHandler.java`
- **Use HTTPS in production**
- **Validate tokens on protected endpoints**
- **Store sensitive credentials securely** (not in code)

## 📝 Next Steps

After OAuth is working, you can:
- Add user profile management
- Store user data in database
- Implement token refresh
- Add logout functionality
- Support multiple OAuth providers (Google, etc.)