# BG Removal

A React-based background-removal web app interface with a
Node.js/Express backend, Clerk authentication, and MongoDB-backed user
credit records.

> **Project status:** This repository currently contains the frontend
> experience and account/credit backend foundation. The uploaded-image
> flow currently navigates to a result page that displays bundled sample
> images; an actual background-removal API/model integration and
> downloadable processed-image flow are not implemented yet. The credit
> purchase buttons are also presentation-only at this stage.

## Features

### Frontend

-   Responsive landing page built with React.
-   Image file selection from the home page and upload section.
-   Clerk sign-in integration; selecting an image while signed out opens
    the sign-in flow.
-   Before/after sample image comparison with an interactive slider.
-   Result and credit-plan pages.
-   Toast notifications for frontend API errors.

### Backend

-   Express API server.
-   MongoDB connection using Mongoose.
-   Clerk webhook endpoint to create, update, and delete user records.
-   Authenticated endpoint to retrieve a user's available credit
    balance.
-   New user records start with a default balance of 5 credits.

## Tech Stack

**Frontend** - React 19 - Vite - Tailwind CSS - React Router - Clerk
(`@clerk/react`) - Axios - React Toastify

**Backend** - Node.js - Express - MongoDB - Mongoose - JSON Web Token
(`jsonwebtoken`) - Svix (Clerk webhook verification) - Multer, Razorpay,
Axios, CORS, and dotenv are included as server dependencies.

## Project Structure

``` text
bg-removal/
├── client/
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── components/
│       ├── context/
│       └── pages/
└── server/
    ├── configs/
    ├── controllers/
    ├── middlewares/
    ├── models/
    └── routes/
```

## Prerequisites

-   Node.js and npm
-   A MongoDB database
-   A Clerk application (for authentication)

## Getting Started

Clone the repository:

``` bash
git clone https://github.com/soudipta6010/bg-removal.git
cd bg-removal
```

### 1. Configure the backend

``` bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

``` env
PORT=4000
MONGODB_URI=your_mongodb_connection_string
CLERK_WEBHOOK_SECRET=your_clerk_webhook_signing_secret
```

`MONGODB_URI` should be the MongoDB connection URI without the database
name suffix; the application appends `/bg-removal`.

Start the backend:

``` bash
npm run server
```

The server runs on port `4000` by default (or the port configured in
`PORT`).

### 2. Configure the frontend

Open a second terminal:

``` bash
cd client
npm install
```

Create a `.env` file inside the `client` directory:

``` env
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
VITE_BACKEND_URL=http://localhost:4000
```

Start the Vite development server:

``` bash
npm run dev
```

Open the local URL printed by Vite in your terminal.

## Clerk Setup

1.  Create an application in the Clerk dashboard.

2.  Copy its publishable key into `client/.env` as
    `VITE_CLERK_PUBLISHABLE_KEY`.

3.  Configure a Clerk webhook pointing to:

    ``` text
    http://localhost:4000/api/user/webhooks
    ```

    For local development, expose your local server through a secure
    webhook-forwarding/tunnelling tool and use the resulting public URL
    in Clerk.

4.  Subscribe the webhook to the `user.created`, `user.updated`, and
    `user.deleted` events.

5.  Copy the webhook signing secret into `server/.env` as
    `CLERK_WEBHOOK_SECRET`.

## API Endpoints

  -----------------------------------------------------------------------
  Method                  Endpoint                Description
  ----------------------- ----------------------- -----------------------
  `GET`                   `/`                     Basic API health
                                                  response
                                                  (`API Working`).

  `POST`                  `/api/user/webhooks`    Receives Clerk user
                                                  lifecycle webhooks.

  `GET`                   `/api/user/credits`     Returns the
                                                  authenticated user's
                                                  credit balance.
                                                  Requires a Clerk
                                                  session token in the
                                                  `token` request header.
  -----------------------------------------------------------------------

Example response from the credits endpoint:

``` json
{
  "success": true,
  "credit": 5
}
```

The returned balance depends on the user's record in MongoDB.

## Available Scripts

### Client (`client/`)

  Command             Description
  ------------------- ---------------------------------------
  `npm run dev`       Start the Vite development server.
  `npm run build`     Build the frontend for production.
  `npm run preview`   Preview the production build locally.
  `npm run lint`      Run ESLint.

### Server (`server/`)

  Command            Description
  ------------------ --------------------------------
  `npm start`        Start the Express server.
  `npm run server`   Start the server with Nodemon.

## Current Limitations / Future Improvements

-   Connect an image-processing service or model to perform real
    background removal.
-   Pass the selected image to the backend and display the actual
    processed output.
-   Implement a working download action for processed images.
-   Connect the credit plans to a payment provider and update balances
    after successful payment.
-   Add stronger server-side verification for authenticated requests
    before accessing user data.

## Security Notes

-   Do not commit `.env` files, API keys, database credentials, or
    webhook secrets.
-   Keep the Clerk webhook signing secret and MongoDB connection string
    private.
-   Configure production webhook URLs and frontend/backend environment
    variables separately from local development.

## Author

**Soudipta Sarkar**

-   GitHub: [@soudipta6010](https://github.com/soudipta6010)
-   Repository: [bg-removal](https://github.com/soudipta6010/bg-removal)
