# StayScout

### A full-stack accommodation platform focused on multi-user workflows, listing ownership, and secure backend operations.

StayScout is a full-stack accommodation marketplace where users can discover properties, create and manage listings, upload images, and interact through reviews.

The project goes beyond basic CRUD by implementing the backend rules that make a multi-user application reliable: authentication, authorization, persistent sessions, server-side validation, ownership checks, and cloud-based media storage.

##  Live Demo

[**View StayScout Live →**](https://stayscout-fcfx.onrender.com/listings)


##  Core Features

- **Authentication & Sessions** — User registration and login with Passport.js and persistent MongoDB-backed sessions.
- **Property Management** — Authenticated users can create, edit, and delete their own listings.
- **Ownership Authorization** — Listing and review actions are protected by server-side ownership checks.
- **Review System** — Users can submit reviews with validated 1–5 star ratings.
- **Cloud Image Storage** — Property images are uploaded and managed through Cloudinary.
- **Server-Side Validation** — Joi validates incoming review data before it reaches the application logic.
- **Structured Error Handling** — Custom middleware centralizes asynchronous errors and application failures.

##  Engineering Decisions

### Authentication is handled through persistent sessions

StayScout uses Passport.js for authentication with MongoDB-backed sessions, allowing the server to identify authenticated users across requests and protect user-specific operations.

### Authorization is enforced on the server

A logged-in user is not automatically allowed to modify every resource. Before protected operations, the backend verifies whether the current user actually owns the listing or authored the review.

### Images are handled as application data

Property images are uploaded to Cloudinary rather than stored directly in the application, keeping media storage separate from the core application and database layer.

### Validation happens before application logic

User-submitted data is validated on the server before reaching the relevant application logic, preventing invalid or malformed data from being processed.

##  Tech Stack

- **Frontend:** EJS, HTML, CSS, JavaScript, Bootstrap
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Authentication:** Passport.js
- **Validation:** Joi
- **Image Storage:** Cloudinary
- **Sessions:** express-session, connect-mongo
- **Deployment:** Render

