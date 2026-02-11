# Troubleshooting Guide

## Common Issues and Solutions

### 1. "Failed to execute 'json' on 'Response': Unexpected end of JSON input"

This error occurs when the server is not returning a valid JSON response.

**Possible causes and solutions:**

1. **MongoDB is not running**
   - Make sure MongoDB is installed and running
   - Run `mongod` in a terminal to start MongoDB
   - Test the connection using `node backend/test-db.js`

2. **Server is not running**
   - Make sure the backend server is running
   - Navigate to the backend directory and run `npm run dev`
   - Check for any error messages in the console

3. **CORS issues**
   - The server might be blocking requests from the frontend
   - Check the CORS settings in `backend/server.js`
   - Make sure the origin is set correctly

4. **API URL is incorrect**
   - Check the API_URL in `js/api.js`
   - It should be set to `http://localhost:5000/api` if you're running the server locally

5. **Network issues**
   - Check if you can access the API directly at `http://localhost:5000/api-test.html`
   - Check the browser's developer console for network errors

### 2. Registration or Login Fails

**Possible causes and solutions:**

1. **Validation errors**
   - Make sure all required fields are filled in
   - Check the validation rules in the backend controllers

2. **User already exists**
   - Try registering with a different email address
   - Check if the user already exists in the database

3. **Password issues**
   - Make sure the password meets the minimum requirements (at least 6 characters)
   - Check if the password is being hashed correctly

### 3. MongoDB Connection Issues

**Possible causes and solutions:**

1. **MongoDB is not installed**
   - Install MongoDB following the instructions in the README

2. **MongoDB is not running**
   - Start MongoDB using `mongod`
   - Check if MongoDB is running on the default port (27017)

3. **Connection string is incorrect**
   - Check the MONGO_URI in the `.env` file
   - Make sure it's set to `mongodb://localhost:27017/skillswap` for local development

4. **Authentication issues**
   - If you're using MongoDB Atlas, make sure the username and password are correct
   - Check if the IP address is whitelisted

### 4. Server Startup Issues

**Possible causes and solutions:**

1. **Port is already in use**
   - Change the PORT in the `.env` file
   - Check if another process is using port 5000

2. **Missing dependencies**
   - Run `npm install` to install all dependencies
   - Check if all required packages are installed

3. **Environment variables not set**
   - Make sure the `.env` file exists and has all required variables
   - Check if the environment variables are being loaded correctly

## Testing the API Directly

You can test the API directly using the test page at `http://localhost:5000/api-test.html`. This page allows you to:

1. Test the MongoDB connection
2. Register a new user
3. Login with an existing user

If the API works correctly on the test page but not in the frontend, there might be an issue with the frontend code.

## Debugging Tips

1. **Check the server logs**
   - Look for error messages in the terminal where the server is running
   - Check for any warnings or errors

2. **Check the browser console**
   - Open the browser's developer tools (F12)
   - Look for error messages in the console
   - Check the network tab to see the API requests and responses

3. **Use console.log**
   - Add console.log statements to the code to debug issues
   - Check the values of variables at different points in the code

4. **Test API endpoints with Postman**
   - Use Postman to test the API endpoints directly
   - Check if the API returns the expected responses